#!/usr/bin/env node

/**
 * Validates file formats for staged files
 * Enforces best practices for web performance
 */

const BLOCKED_EXTENSIONS = {
  fonts: {
    disallowed: ['.woff', '.ttf', '.otf', '.eot'],
    allowed: ['.woff2'],
    message: 'Only .woff2 fonts are allowed for optimal performance',
  },
  images: {
    disallowed: ['.jpg', '.jpeg', '.png', '.gif'],
    allowed: ['.webp', '.svg'],
    message: 'Only .webp and .svg images are allowed for optimal performance',
  },
};

function validateFiles(files) {
  const errors = [];

  files.forEach((file) => {
    const lowerFile = file.toLowerCase();

    // Check fonts
    if (BLOCKED_EXTENSIONS.fonts.disallowed.some((ext) => lowerFile.endsWith(ext))) {
      errors.push({
        file,
        type: 'Font',
        message: BLOCKED_EXTENSIONS.fonts.message,
        allowed: BLOCKED_EXTENSIONS.fonts.allowed.join(', '),
      });
    }

    // Check images
    if (BLOCKED_EXTENSIONS.images.disallowed.some((ext) => lowerFile.endsWith(ext))) {
      errors.push({
        file,
        type: 'Image',
        message: BLOCKED_EXTENSIONS.images.message,
        allowed: BLOCKED_EXTENSIONS.images.allowed.join(', '),
      });
    }
  });

  return errors;
}

function main() {
  const stagedFiles = process.argv.slice(2);

  if (stagedFiles.length === 0) {
    process.exit(0);
  }

  const errors = validateFiles(stagedFiles);

  if (errors.length > 0) {
    console.error('\n❌ File Format Validation Failed:\n');

    errors.forEach(({ file, type, message, allowed }) => {
      console.error(`  ${type}: ${file}`);
      console.error(`  → ${message}`);
      console.error(`  → Allowed formats: ${allowed}\n`);
    });

    console.error(
      'Please convert these files to the allowed formats before committing.\n'
    );
    process.exit(1);
  }

  process.exit(0);
}

main();
