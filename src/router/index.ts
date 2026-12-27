import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import Products from "../pages/Products.vue";
import About from "../pages/About.vue";
import Contact from "../pages/Contact.vue";

const siteName = "Shree Madhur Kesar Mango";
const primaryDomain = "https://www.shrimadhurkesar.com";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: Home,
      meta: {
        title: "Fresh Kesar Mangoes from Nanded",
        description:
          "Buy naturally ripened, chemical-free Kesar mangoes and mango products directly from our family farm in Nanded, Maharashtra.",
      },
    },
    {
      path: "/products",
      component: Products,
      meta: {
        title: "Fresh Mangoes & Mango Products",
        description:
          "Explore fresh Kesar mangoes, Aam Papad, dried mango slices, mango pulp, and gift boxes from Shri Madhur Kesar Mango.",
      },
    },
    {
      path: "/about",
      component: About,
      meta: {
        title: "Our Family Mango Farm",
        description:
          "Learn about Shri Madhur Kesar Mango, our family-owned Kesar mango farm in Nanded, and our chemical-free farming journey since 2008.",
      },
    },
    {
      path: "/contact",
      component: Contact,
      meta: {
        title: "Contact & Mango Orders",
        description:
          "Contact Shree Madhur Kesar Mango for fresh Kesar mango orders, bulk pricing, gift boxes, and mango product enquiries.",
      },
    },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

function setMeta(name: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("name", name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setProperty(property: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute("property", property);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

router.afterEach((to) => {
  const pageTitle = typeof to.meta.title === "string" ? to.meta.title : "Fresh Kesar Mangoes";
  const description =
    typeof to.meta.description === "string"
      ? to.meta.description
      : "Naturally ripened Kesar mangoes from Nanded, Maharashtra.";
  const canonicalUrl = `${primaryDomain}${to.path === "/" ? "/" : to.path}`;

  document.title = `${pageTitle} | ${siteName}`;
  setMeta("description", description);
  setMeta("robots", "index, follow, max-image-preview:large");
  setProperty("og:title", document.title);
  setProperty("og:description", description);
  setProperty("og:url", canonicalUrl);
  setProperty("og:locale", "en_IN");
  setProperty("og:site_name", siteName);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }
  canonical.setAttribute("href", canonicalUrl);
});

export default router;
