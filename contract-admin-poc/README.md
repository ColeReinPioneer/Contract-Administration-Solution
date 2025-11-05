# Contract Administration POC

A proof-of-concept application for contract administration tracking, built with Next.js, React, and TypeScript.

## Overview

This is a **mocked POC**: no real parsing or model calls. All data is hard-coded seed data, and API endpoints return stub responses. The application demonstrates the user flow from contract upload → dashboard tracking → chat-based querying.

## Features

- **Upload Page** (`/upload`) - Simulate contract upload and extraction
- **Dashboard** (`/dashboard`) - View and filter contract administration tracker items
- **Chat** (`/chat`) - Query contract terms using a mock RAG system

## Setup

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd contract-admin-poc
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Flow

### 1. Upload Page (`/upload`)
- Click "Simulate Upload" button
- View mock upload summary (12 items extracted, 3 flagged)
- Navigate to dashboard to review items

### 2. Dashboard (`/dashboard`)
- View seeded CA Tracker rows (3 sample items)
- Filter by:
  - **Category**: Financial, Scope, Schedule, Compliance
  - **Compliance**: Compliant, At Risk, Non-Compliant, Unknown
  - **Open Actions**: Yes/No
  - **Owner**: Text search across all owner fields (QISG, Xcel, RACI roles)
- Table displays key fields: Ref, Section, Title, Topic, Category, Frequency, Deliverable, Owners, Open Actions, Compliance Status
- Link to Chat page for querying contract terms

### 3. Chat (`/chat`)
- Ask questions like:
  - "What is the reimbursement rate for LOC?"
  - "What are payment terms?"
  - "Who is responsible for LOC compliance?"
- Responses include section and page citations from the mock contract data
- Example queries trigger canned answers with citations from `chat.seed.json`

## Project Structure

```
/contract-admin-poc
  /data
    ca_items.seed.json       # CA Tracker items (3 sample rows)
    chunks.seed.json          # Contract text chunks for fake retrieval
    chat.seed.json            # Q&A mappings for canned chat responses
  /lib
    fakeRag.ts                # Mock RAG functions (keyword matching)
    normalize.ts              # Utility functions (stub)
  /pages
    /api
      extract.ts              # Mock extraction endpoint
      chat.ts                 # Chat Q&A endpoint (uses fakeRag)
      upload.ts               # Mock upload endpoint
      items.ts                # Filterable items endpoint
    upload.tsx                # Upload page
    dashboard.tsx             # Main tracker dashboard
    chat.tsx                  # Chat interface
  /components
    Table.tsx                 # Reusable table component
    RowDrawer.tsx             # Drawer for expanded row details
    Filters.tsx               # Filter component
    StatusChips.tsx           # Status badge component
  /public
    /samples
      contract1.pdf           # Sample contract (placeholder)
      page7.png               # Sample page image (placeholder)
  README.md
```

## API Endpoints

### `GET /api/items`
Returns filtered CA tracker items.

**Query Parameters:**
- `category` - Filter by category (Financial, Scope, etc.)
- `compliance` - Filter by compliance status
- `openActions` - Filter by open actions (true/false)
- `owner` - Search owners by name (partial match)

**Response:**
```json
{
  "items": [...]
}
```

### `POST /api/upload`
Mock upload endpoint.

**Response:**
```json
{
  "contractId": "contract-001",
  "totalItems": 12,
  "flaggedItems": 3,
  "message": "Upload processed (mock)..."
}
```

### `POST /api/chat`
Chat Q&A endpoint using mock RAG.

**Body:**
```json
{
  "query": "What is the reimbursement rate for LOC?"
}
```

**Response:**
```json
{
  "answer": "...",
  "citations": [{ "section": "SOW §4.2", "page": 7 }]
}
```

### `GET /api/extract`
Mock extraction endpoint (returns seed items).

## Replacing Stubs

To convert this POC into a real application:

1. **Upload Endpoint** (`/api/upload`):
   - Integrate file storage (e.g., Azure Blob Storage)
   - Add OCR/document parsing (e.g., Azure Form Recognizer)
   - Connect to extraction pipeline

2. **Extract Endpoint** (`/api/extract`):
   - Replace seed data with actual extraction results
   - Connect to ML model or extraction service
   - Update `ca_items.seed.json` with real extracted data

3. **Chat Endpoint** (`/api/chat`):
   - Replace `fakeRag.ts` with real embeddings
   - Integrate Azure AI Search or vector database
   - Use GPT-4 or similar for answer generation

4. **Data Storage**:
   - Replace JSON files with database (PostgreSQL, MongoDB, etc.)
   - Implement proper data models and migrations

## Acceptance Criteria

✅ Navigation flow: Upload → Dashboard → Chat works  
✅ Dashboard filters work via API query params  
✅ Chat returns answers with section/page citations  
✅ No crashes, no external services required  
✅ All seed data loads correctly

## Notes

- All data is static seed data - no persistence between sessions
- The "RAG" system uses simple keyword matching
- Source page images are placeholders - add actual PDF page images to `/public/samples`
- Components are created but not all are integrated into pages yet (can be added for polish)
