interface DocumentationDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DocumentationDetailPage({
  params,
}: DocumentationDetailPageProps) {
  const { id } = await params;

  return (
    <main>
      <h1>Detail Dokumentasi</h1>
      <p>ID Dokumentasi: {id}</p>
    </main>
  );
}