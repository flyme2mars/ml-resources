import { Resource, resourceData } from "@/types/resource";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

function collectLinks(resource: Resource): { name: string; url: string }[] {
  if (resource.type !== "folder") {
    return resource.url ? [{ name: resource.name, url: resource.url }] : [];
  }
  return (resource.children ?? []).flatMap(collectLinks);
}

// CollectionPage + ItemList describing exactly the links rendered on the page.
export function buildStructuredData() {
  const links = collectLinks(resourceData);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/#collection`,
    url: SITE_URL,
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
    },
    about: (resourceData.children ?? []).map((section) => ({
      "@type": "Thing",
      name: section.name,
    })),
    mainEntity: {
      "@type": "ItemList",
      name: "Machine Learning Resources",
      numberOfItems: links.length,
      itemListElement: links.map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: link.name,
        url: link.url,
      })),
    },
  };
}
