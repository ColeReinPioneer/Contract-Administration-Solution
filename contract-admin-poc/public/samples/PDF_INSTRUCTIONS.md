# PDF Files Instructions

## Required PDF Files

To enable full PDF viewing functionality, place the following PDF files in this directory:

1. **contract-001.pdf** - For "Xcel Energy - Transmission Construction"
2. **contract-002.pdf** - For "Pathway Project - Substation Agreement"

## Current Status

Currently, the application uses a **placeholder PDF viewer** when actual PDF files are not found. The placeholder shows:
- Sample page layouts
- Contract name and information
- Instructions on where to place PDF files

## How to Add PDFs

1. Copy your contract PDF files to this directory (`/public/samples/`)
2. Name them exactly:
   - `contract-001.pdf`
   - `contract-002.pdf`
3. Refresh the application - the PDFs will automatically be used instead of placeholders

## Placeholder Features

When PDFs are not available, the placeholder:
- Shows a visual representation of contract pages
- Displays the contract name
- Shows which pages would be linked from CA Tracker items
- Provides clear instructions on adding actual PDFs

Once you add the actual PDF files, they will be rendered using the react-pdf library with full functionality including:
- Page navigation
- Text layer for searchability
- Annotation layer for interactive elements
- Jumping to specific pages from table rows

