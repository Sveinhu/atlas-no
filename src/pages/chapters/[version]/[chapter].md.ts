import type { APIRoute, GetStaticPaths } from "astro";
import { getEditions, editionKey } from "@/lib/textbooks";
import { renderChapterToMarkdown } from "@/textbook-loader/renderers/markdown-renderer";

export const getStaticPaths: GetStaticPaths = async () => {
    const editions = await getEditions();
    const paths = [];

    for (const textbook of editions) {
        const key = editionKey(textbook.data.version, textbook.data.language);
        for (const chapter of textbook.data.chapters) {
            paths.push({
                params: {
                    version: key,
                    chapter: chapter.slug,
                },
                props: {
                    version: key,
                    chapter,
                },
            });
        }
    }

    return paths;
};

export const GET: APIRoute = ({ props }) => {
    const { version, chapter } = props as any;
    const chapterUrl = `https://aisafetytextbook.com/chapters/${version}/${chapter.slug}/${chapter.sections[0].slug}`;

    const markdown = renderChapterToMarkdown(chapter, chapterUrl);

    return new Response(markdown, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
        },
    });
};
