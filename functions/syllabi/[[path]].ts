// The PDFs must not be downloadable directly. /api/syllabus/[slug] reads them through env.ASSETS, which skips this.
export const onRequest: PagesFunction = () => new Response("Not found", { status: 404 });
