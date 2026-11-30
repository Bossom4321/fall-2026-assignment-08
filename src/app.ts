import express, { Request, Response } from 'express';

export const app = express();

app.use(express.json());

// Helper function to validate and extract numeric operands from query parameters
function parseOperands(req: Request): { a: number; b: number } | null {
  const { a, b } = req.query;

  if (typeof a !== 'string' || typeof b !== 'string') {
    return null;
  }

  const trimmedA = a.trim();
  const trimmedB = b.trim();

  if (trimmedA === '' || trimmedB === '') {
    return null;
  }

  const numA = Number(trimmedA);
  const numB = Number(trimmedB);

  if (Number.isNaN(numA) || Number.isNaN(numB)) {
    return null;
  }

  return { a: numA, b: numB };
}

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Add endpoint
app.get('/api/v1/add', function (req: Request, res: Response) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a + operands.b });
});

// Subtract endpoint
app.get('/api/v1/subtract', function (req: Request, res: Response) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a - operands.b });
});

// Multiply endpoint
app.get('/api/v1/multiply', function (req: Request, res: Response) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  res.status(200).json({ result: operands.a * operands.b });
});

// Divide endpoint
app.get('/api/v1/divide', function (req: Request, res: Response) {
  const operands = parseOperands(req);
  if (!operands) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }
  if (operands.b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }
  res.status(200).json({ result: operands.a / operands.b });
});
