export default async function ServicePage({ params }) {
  const { slug } = await params;
  return (
    <main>
      <h1>Service: {slug}</h1>
    </main>
  );
}
