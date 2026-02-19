#!/usr/bin/env node

/**
 * Unified image processing pipeline for the Disrupt website.
 *
 * Replaces process-home-images.mjs, process-about-images.mjs,
 * process-alternative-images.mjs, and generate-placeholders.mjs
 * with a single CLI tool.
 *
 * Usage:
 *   npm run image:add -- --source <path> --name <name> --section <section> [options]
 *
 * Options:
 *   --source <path>    Source image file or directory (with --batch)
 *   --name <name>      Output name prefix (kebab-case, e.g. our-team)
 *   --section <s>      Target section: homepage, about, or product
 *   --preset <p>       Size preset: standard (default) or hero
 *   --key <key>        Export key (camelCase) if different from name
 *   --replace          Replace existing image (removes old imports/entry first)
 *   --batch            Process all images in source directory
 *   --dry-run          Preview without writing anything
 *   --list             List all existing images grouped by section
 */

import sharp from 'sharp'
import { mkdir, readFile, writeFile, readdir, stat } from 'fs/promises'
import { join, basename, extname, resolve } from 'path'
import { existsSync } from 'fs'

// ─── Configuration ─────────────────────────────────────────────

const PRESETS = {
  standard: {
    mobile:  { width: 500,  height: 280 },
    tablet:  { width: 800,  height: 448 },
    desktop: { width: 1200, height: 672 },
  },
  hero: {
    mobile:  { width: 640,  height: null },
    tablet:  { width: 1024, height: null },
    desktop: { width: 1440, height: null },
  },
}

const QUALITY = {
  mobile:  { webp: 88, avif: 78, png: 88 },
  tablet:  { webp: 85, avif: 75, png: 85 },
  desktop: { webp: 82, avif: 72, png: 82 },
}

const PNG_COMPRESSION = 8

const PLACEHOLDER = {
  width: 20,
  blur: 5,
  quality: 20,
}

const SECTIONS = {
  homepage: {
    outputDir: 'src/assets/optimized',
    barrelFile: 'src/assets/optimized/index.ts',
    exportName: 'optimizedImages',
    placeholderRelPath: './placeholders',
  },
  about: {
    outputDir: 'src/assets/optimized/about',
    barrelFile: 'src/assets/optimized/about/index.ts',
    exportName: 'aboutImages',
    placeholderRelPath: '../placeholders',
  },
  product: {
    outputDir: 'src/assets/optimized/product',
    barrelFile: 'src/assets/optimized/product/index.ts',
    exportName: 'productImages',
    placeholderRelPath: '../placeholders',
  },
}

const PLACEHOLDER_DIR = 'src/assets/optimized/placeholders'
const BREAKPOINTS = ['mobile', 'tablet', 'desktop']
const FORMATS = ['webp', 'avif', 'png']
const IMAGE_EXTENSIONS = /\.(png|jpe?g|tiff?|webp|avif)$/i

// ─── Utilities ─────────────────────────────────────────────────

function toCamelCase(str) {
  return str.replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase())
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function toLabel(kebab) {
  return kebab.split('-').map(capitalize).join(' ')
}

function die(msg) { console.error(`Error: ${msg}`); process.exit(1) }

function parseArgs() {
  const args = process.argv.slice(2)
  const parsed = {}

  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--source':  parsed.source = args[++i] ?? die(`--source requires a value`); break
      case '--name':    parsed.name = args[++i] ?? die(`--name requires a value`); break
      case '--section': parsed.section = args[++i] ?? die(`--section requires a value`); break
      case '--preset':  parsed.preset = args[++i] ?? die(`--preset requires a value`); break
      case '--key':     parsed.key = args[++i] ?? die(`--key requires a value`); break
      case '--replace': parsed.replace = true; break
      case '--batch':   parsed.batch = true; break
      case '--dry-run': parsed.dryRun = true; break
      case '--list':    parsed.list = true; break
    }
  }

  return parsed
}

function printUsage() {
  console.log(`
Usage: npm run image:add -- --source <path> --name <name> --section <section> [options]

Options:
  --source <path>    Source image file or directory (with --batch)
  --name <name>      Output name prefix (kebab-case, e.g. our-team)
  --section <s>      Target section: homepage, about, or product
  --preset <p>       Size preset: standard (default) or hero
  --key <key>        Export key (camelCase) if different from name
  --replace          Replace existing image (removes old entry first)
  --batch            Process all images in source directory
  --dry-run          Preview without writing anything
  --list             List all existing images grouped by section

Examples:
  npm run image:add -- --source ~/Desktop/photo.png --name our-team --section about
  npm run image:add -- --source ~/Desktop/hero.png --name hero-frame --section homepage --preset hero
  npm run image:add -- --source ~/Desktop/img.png --name feature-6-image --section homepage --key feature6
  npm run image:add -- --source ~/Desktop/updated.png --name our-story --section about --replace
  npm run image:add -- --source ~/Desktop/images/ --section about --batch
  npm run image:add -- --source ~/Desktop/photo.png --name our-team --section about --dry-run
`)
}

// ─── Image Processing ──────────────────────────────────────────

async function processImage(sourcePath, name, section, preset, dryRun) {
  const sectionConfig = SECTIONS[section]
  const sizes = PRESETS[preset]
  const outputDir = sectionConfig.outputDir

  const metadata = await sharp(sourcePath).metadata()
  console.log(`  Source: ${metadata.width}x${metadata.height}`)

  if (!dryRun) {
    await mkdir(outputDir, { recursive: true })
    await mkdir(PLACEHOLDER_DIR, { recursive: true })
  }

  const createdFiles = []

  for (const size of BREAKPOINTS) {
    const dims = sizes[size]
    const quality = QUALITY[size]

    const resizeOpts = dims.height
      ? { width: dims.width, height: dims.height, fit: 'cover', position: 'center' }
      : { width: dims.width }

    for (const format of FORMATS) {
      const filename = `${name}-${size}.${format}`
      const outPath = join(outputDir, filename)
      createdFiles.push(outPath)

      if (!dryRun) {
        const pipeline = sharp(sourcePath).resize(resizeOpts)

        switch (format) {
          case 'webp':
            await pipeline.webp({ quality: quality.webp }).toFile(outPath)
            break
          case 'avif':
            await pipeline.avif({ quality: quality.avif }).toFile(outPath)
            break
          case 'png':
            await pipeline.png({ quality: quality.png, compressionLevel: PNG_COMPRESSION }).toFile(outPath)
            break
        }
      }
    }

    const displayDims = dims.height ? `${dims.width}x${dims.height}` : `${dims.width}xAuto`
    console.log(`  ${dryRun ? '[dry-run] ' : ''}✓ ${size} (${displayDims})`)
  }

  // Generate placeholder from desktop dimensions
  const placeholderName = `${name}-desktop-placeholder.webp`
  const placeholderPath = join(PLACEHOLDER_DIR, placeholderName)
  createdFiles.push(placeholderPath)

  const desktopDims = sizes.desktop
  const placeholderHeight = desktopDims.height
    ? Math.round(PLACEHOLDER.width * (desktopDims.height / desktopDims.width))
    : Math.round(PLACEHOLDER.width * (metadata.height / metadata.width))

  if (!dryRun) {
    await sharp(sourcePath)
      .resize(PLACEHOLDER.width, placeholderHeight)
      .blur(PLACEHOLDER.blur)
      .webp({ quality: PLACEHOLDER.quality })
      .toFile(placeholderPath)
  }

  console.log(`  ${dryRun ? '[dry-run] ' : ''}✓ placeholder (${PLACEHOLDER.width}x${placeholderHeight})`)

  return createdFiles
}

// ─── Barrel File Management ────────────────────────────────────

function generateImportBlock(name, key, sectionConfig) {
  const lines = []

  lines.push(`// ${toLabel(name)}`)

  for (const size of BREAKPOINTS) {
    for (const format of FORMATS) {
      const varName = `${key}${capitalize(size)}${capitalize(format)}`
      lines.push(`import ${varName} from './${name}-${size}.${format}'`)
    }
  }

  const placeholderFile = `${name}-desktop-placeholder.webp`
  lines.push(`import ${key}Placeholder from '${sectionConfig.placeholderRelPath}/${placeholderFile}'`)

  return lines
}

function generateExportEntry(key) {
  const i1 = '  '
  const i2 = '    '
  const i3 = '      '

  const lines = []
  lines.push(`${i1}${key}: {`)

  for (const size of BREAKPOINTS) {
    lines.push(`${i2}${size}: {`)
    lines.push(`${i3}webp: ${key}${capitalize(size)}Webp,`)
    lines.push(`${i3}avif: ${key}${capitalize(size)}Avif,`)
    lines.push(`${i3}fallback: ${key}${capitalize(size)}Png,`)
    lines.push(`${i2}},`)
  }

  lines.push(`${i2}placeholder: ${key}Placeholder,`)
  lines.push(`${i1}},`)

  return lines
}

function removeExistingEntry(lines, key) {
  const importRegex = new RegExp(`^import ${key}[A-Z]`)
  const toRemove = new Set()

  // Mark import lines for removal
  for (let i = 0; i < lines.length; i++) {
    if (importRegex.test(lines[i])) {
      toRemove.add(i)
    }
  }

  // Mark comment headers above contiguous import groups
  if (toRemove.size > 0) {
    const sortedIndices = [...toRemove].sort((a, b) => a - b)

    for (let j = 0; j < sortedIndices.length; j++) {
      const idx = sortedIndices[j]
      const prevIdx = j > 0 ? sortedIndices[j - 1] : -2

      // Start of a new contiguous group
      if (idx - prevIdx > 1 && idx > 0) {
        const lineAbove = lines[idx - 1]
        if (/^\/\/ /.test(lineAbove) && !/[Pp]laceholder/.test(lineAbove)) {
          toRemove.add(idx - 1)
        }
      }
    }
  }

  // Remove marked lines
  let result = lines.filter((_, i) => !toRemove.has(i))

  // Remove export entry block
  const entryRegex = new RegExp(`^  ${key}: \\{`)
  const withoutEntry = []
  let i = 0

  while (i < result.length) {
    if (entryRegex.test(result[i])) {
      let depth = 0
      do {
        for (const ch of result[i]) {
          if (ch === '{') depth++
          if (ch === '}') depth--
        }
        i++
      } while (depth > 0 && i < result.length)
      continue
    }
    withoutEntry.push(result[i])
    i++
  }

  // Clean up consecutive blank lines
  const cleaned = []
  for (const line of withoutEntry) {
    if (line.trim() === '' && cleaned.length > 0 && cleaned[cleaned.length - 1].trim() === '') {
      continue
    }
    cleaned.push(line)
  }

  return cleaned
}

async function updateBarrelFile(name, key, section, dryRun, replace) {
  const sectionConfig = SECTIONS[section]
  const barrelPath = sectionConfig.barrelFile

  // Create barrel file if it doesn't exist
  const initial = `export const ${sectionConfig.exportName} = {\n}\n`
  if (!existsSync(barrelPath)) {
    if (dryRun) {
      console.log(`  [dry-run] Would create barrel file: ${barrelPath}`)
    } else {
      await writeFile(barrelPath, initial)
      console.log(`  Created barrel file: ${barrelPath}`)
    }
  }

  let content = existsSync(barrelPath) ? await readFile(barrelPath, 'utf-8') : initial
  let lines = content.split('\n')

  // Replace mode: remove existing entry first
  if (replace) {
    const before = lines.length
    lines = removeExistingEntry(lines, key)
    const removed = before - lines.length
    if (removed > 0) {
      console.log(`  ${dryRun ? '[dry-run] Would remove' : 'Removed'} ${removed} lines for existing "${key}" entry`)
    }
  }

  // Find the export const line
  const exportIdx = lines.findIndex(l => l.startsWith(`export const ${sectionConfig.exportName}`))
  if (exportIdx === -1) {
    console.error(`  ✗ Could not find "export const ${sectionConfig.exportName}" in ${barrelPath}`)
    process.exit(1)
  }

  // Insert imports before the export line
  const importBlock = generateImportBlock(name, key, sectionConfig)

  // Add blank line separator if previous line isn't already empty
  if (exportIdx > 0 && lines[exportIdx - 1].trim() !== '') {
    lines.splice(exportIdx, 0, '', ...importBlock, '')
  } else {
    lines.splice(exportIdx, 0, ...importBlock, '')
  }

  // Find the closing brace of the export object
  const newExportIdx = lines.findIndex(l => l.startsWith(`export const ${sectionConfig.exportName}`))
  let closingBraceIdx = -1
  let depth = 0

  for (let i = newExportIdx; i < lines.length; i++) {
    for (const ch of lines[i]) {
      if (ch === '{') depth++
      if (ch === '}') {
        depth--
        if (depth === 0) {
          closingBraceIdx = i
          break
        }
      }
    }
    if (closingBraceIdx !== -1) break
  }

  if (closingBraceIdx === -1) {
    console.error(`  ✗ Could not find closing brace for ${sectionConfig.exportName} object`)
    process.exit(1)
  }

  // Insert export entry before closing brace
  const exportEntry = generateExportEntry(key)
  lines.splice(closingBraceIdx, 0, ...exportEntry)

  const result = lines.join('\n')

  if (dryRun) {
    console.log(`  [dry-run] Would update barrel file: ${barrelPath}`)
    console.log(`    +${importBlock.length} import lines, +${exportEntry.length} export entry lines`)
  } else {
    await writeFile(barrelPath, result)
    console.log(`  ✓ Updated ${barrelPath}`)
  }
}

// ─── List Existing Images ──────────────────────────────────────

const SECTION_LABELS = {
  homepage: 'Homepage — disruptinc.io',
  about:   'About — disruptinc.io/about',
  product: 'Product — disruptinc.io/product',
}

function findLabelForKey(lines, key) {
  // Skip placeholder imports — find actual image imports
  const importRegex = new RegExp(`^import ${key}(?!Placeholder)[A-Z]`)
  const importIdx = lines.findIndex(l => importRegex.test(l))
  if (importIdx === -1) return ''

  // Walk backwards from the import to find the descriptive comment
  for (let i = importIdx - 1; i >= Math.max(0, importIdx - 3); i--) {
    const line = lines[i].trim()
    if (line.startsWith('// To revert')) continue
    if (line.startsWith('// ')) {
      let label = line.replace(/^\/\/ /, '')
      // Clean up: remove ORIGINAL/ALTERNATIVE suffixes and source-file parentheticals
      label = label.replace(/ - (ORIGINAL|ALTERNATIVE).*$/, '')
      label = label.replace(/ \([^)]*\)$/, '')
      return label.trim()
    }
    if (line === '') break
  }
  return ''
}

function findFilePrefixForKey(lines, key) {
  // Skip placeholder imports — find actual image imports
  const importRegex = new RegExp(`^import ${key}(?!Placeholder)[A-Z]`)
  const importLine = lines.find(l => importRegex.test(l))
  if (!importLine) return ''

  const match = importLine.match(/from '\.\/(?:alternatives\/)?(.+)-(?:mobile|tablet|desktop)/)
  if (match) return match[1]

  // Single-file pattern (no breakpoint suffix, like product-hero-frame)
  const singleMatch = importLine.match(/from '\.\/(.+)\.(?:webp|avif|png)'/)
  if (singleMatch) return singleMatch[1]

  return ''
}

async function listImages(section) {
  const sections = section ? [section] : Object.keys(SECTIONS)

  console.log('\n📋 Existing images by section\n')

  for (const sec of sections) {
    const config = SECTIONS[sec]

    if (!existsSync(config.barrelFile)) {
      console.log(`  ${SECTION_LABELS[sec]}`)
      console.log(`  (no images yet)\n`)
      continue
    }

    const content = await readFile(config.barrelFile, 'utf-8')
    const lines = content.split('\n')

    // Extract keys from the export object
    const exportIdx = lines.findIndex(l => l.startsWith(`export const ${config.exportName}`))
    if (exportIdx === -1) continue

    const keys = []
    for (let i = exportIdx + 1; i < lines.length; i++) {
      const match = lines[i].match(/^  (\w+): \{/)
      if (match) keys.push(match[1])
      if (/^}/.test(lines[i])) break
    }

    console.log(`  ${SECTION_LABELS[sec]}`)
    console.log(`  ${config.barrelFile}`)
    console.log(`  ${'─'.repeat(60)}`)

    // Calculate column widths
    const maxKey = Math.max(...keys.map(k => k.length), 3)
    const maxFile = Math.max(...keys.map(k => findFilePrefixForKey(lines, k).length), 5)

    console.log(`  ${'Key'.padEnd(maxKey)}   ${'Files'.padEnd(maxFile)}   Where on page`)
    console.log(`  ${'─'.repeat(maxKey)}   ${'─'.repeat(maxFile)}   ${'─'.repeat(30)}`)

    for (const key of keys) {
      const filePrefix = findFilePrefixForKey(lines, key)
      const label = findLabelForKey(lines, key)
      const needsKeyFlag = key !== toCamelCase(filePrefix)
      const keyHint = needsKeyFlag ? ` *` : ''

      console.log(`  ${key.padEnd(maxKey)}   ${filePrefix.padEnd(maxFile)}   ${label}${keyHint}`)
    }

    // Check if any entries need --key flag
    const hasKeyMismatch = keys.some(k => k !== toCamelCase(findFilePrefixForKey(lines, k)))
    if (hasKeyMismatch) {
      console.log(`\n  * --key flag needed (export key differs from file prefix)`)
    }

    console.log()
  }

  console.log('To replace an image:')
  console.log('  npm run image:add -- --source <path> --name <file-prefix> --section <section> --replace')
  console.log('  # Add --key <key> when marked with * above\n')
}

// ─── CLI Entry Point ───────────────────────────────────────────

async function main() {
  const args = parseArgs()

  // ─── List Mode ─────────────────────────────────────────
  if (args.list) {
    const section = args.section && SECTIONS[args.section] ? args.section : null
    await listImages(section)
    return
  }

  if (!args.source) {
    printUsage()
    process.exit(1)
  }

  if (!args.section || !SECTIONS[args.section]) {
    console.error(`Error: --section must be one of: ${Object.keys(SECTIONS).join(', ')}`)
    process.exit(1)
  }

  const preset = args.preset || 'standard'
  if (!PRESETS[preset]) {
    console.error(`Error: --preset must be one of: ${Object.keys(PRESETS).join(', ')}`)
    process.exit(1)
  }

  const sourcePath = resolve(args.source)
  if (!existsSync(sourcePath)) {
    console.error(`Error: Source not found: ${sourcePath}`)
    process.exit(1)
  }

  // ─── Batch Mode ──────────────────────────────────────
  if (args.batch) {
    const stats = await stat(sourcePath)
    if (!stats.isDirectory()) {
      console.error('Error: --batch requires --source to be a directory')
      process.exit(1)
    }

    const files = await readdir(sourcePath)
    const imageFiles = files.filter(f => IMAGE_EXTENSIONS.test(f)).sort()

    if (imageFiles.length === 0) {
      console.error('Error: No image files found in source directory')
      process.exit(1)
    }

    console.log(`\nBatch processing ${imageFiles.length} images → ${args.section}`)
    if (args.dryRun) console.log('Mode: DRY RUN')
    console.log()

    let totalFiles = 0

    for (const file of imageFiles) {
      const name = basename(file, extname(file))
        .toLowerCase()
        .replace(/[_\s]+/g, '-')
      const key = toCamelCase(name)
      const filePath = join(sourcePath, file)

      console.log(`Processing: ${name} (from ${file})`)
      const created = await processImage(filePath, name, args.section, preset, args.dryRun)
      await updateBarrelFile(name, key, args.section, args.dryRun, args.replace)
      totalFiles += created.length
      console.log()
    }

    console.log(`✅ Batch complete: ${imageFiles.length} images, ${totalFiles} files ${args.dryRun ? '(dry run)' : 'created'}`)
    return
  }

  // ─── Single Image Mode ───────────────────────────────
  if (!args.name) {
    console.error('Error: --name is required (or use --batch for directory processing)')
    process.exit(1)
  }

  const name = args.name
  const key = args.key || toCamelCase(name)

  console.log(`\n📷 Image Pipeline`)
  console.log(`  Source:  ${sourcePath}`)
  console.log(`  Name:    ${name}`)
  console.log(`  Key:     ${key}`)
  console.log(`  Section: ${args.section}`)
  console.log(`  Preset:  ${preset}`)
  if (args.replace) console.log(`  Mode:    REPLACE`)
  if (args.dryRun) console.log(`  Mode:    DRY RUN`)

  console.log(`\nProcessing: ${name}`)
  const files = await processImage(sourcePath, name, args.section, preset, args.dryRun)

  console.log(`\nUpdating barrel file...`)
  await updateBarrelFile(name, key, args.section, args.dryRun, args.replace)

  console.log(`\n✅ Done! ${args.dryRun ? '(dry run)' : `${files.length} files created`}`)
}

main().catch(err => {
  console.error(`\n✗ ${err.message}`)
  process.exit(1)
})
