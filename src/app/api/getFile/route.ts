  import { promises as fs } from 'fs';
  import { NextResponse } from 'next/server';
  import path from 'path';

  export async function GET(req: Request) {
    const url = new URL(req.url); 
    const slug = url.searchParams.get('path');

    // Validasi slug
    if (!slug || typeof slug !== 'string') {
      return NextResponse.json({ message: 'File path is required' }, { status: 400 });
    }

    const decodedSlug = decodeURIComponent(slug);
    const [folder, ...fileParts] = decodedSlug.split('/');
    const filename = fileParts.join('/');

    // Tentukan folder storage
    const storagePath = path.join(process.cwd(), 'storage', folder);
    const filePathFull = path.join(storagePath, filename);

    try {
      // Cek apakah file ada
      await fs.access(filePathFull);
      const fileContent = await fs.readFile(filePathFull);
      const mimeType = getMimeType(filename);

      const headers = new Headers();
      headers.set('Content-Type', mimeType);
      headers.set('Content-Disposition', `inline; filename="${filename}"`);

      return new NextResponse(fileContent, {
        status: 200,
        headers: headers
      });

    } catch {
      return NextResponse.json({ message: 'File not found' }, { status: 404 });
    }
  }

  // Fungsi untuk mendapatkan MIME type berdasarkan ekstensi file
  function getMimeType(fileName: string) {
    const ext = path.extname(fileName).toLowerCase();
    switch (ext) {
      case '.jpg':
      case '.jpeg':
        return 'image/jpeg';
      case '.png':
        return 'image/png';
      case '.gif':
        return 'image/gif';
      case '.pdf':
        return 'application/pdf';
      case '.mp4':
        return 'video/mp4';
      default:
        return 'application/octet-stream';
    }
  }
