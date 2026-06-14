import type { APIRoute, GetStaticPaths } from "astro";
import { getEditions, editionKey } from "@/lib/textbooks";
import { renderNodesToMarkdown } from "@/textbook-loader/renderers/markdown-renderer";

export const getStaticPaths: GetStaticPaths = async () => {
    const editions = await getEditions();
    const paths = [];

    for (const textbook of editions) {
        const key = editionKey(textbook.data.version, textbook.data.language);
        for (const chapter of textbook.data.chapters) {
            for (const section of chapter.sections) {
                paths.push({
                    params: {
                        version: key,
                        chapter: chapter.slug,
                        section: section.slug,
                    },
                    props: {
                        version: key,
                        chapter,
                        section,
                    },
                });
            }
        }
    }

    return paths;
};

export const GET: APIRoute = ({ props }) => {
    const { version, chapter, section } = props as any;
    const sectionUrl = `https://aisafetytextbook.com/chapters/${version}/${chapter.slug}/${section.slug}`;

    const markdown = renderNodesToMarkdown(section.nodes, section.footnotes, {
        title: section.title,
        description: section.description,
        url: sectionUrl,
    });

    return new Response(markdown, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
        },
    });
};
