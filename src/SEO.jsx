import { Helmet } from "react-helmet-async";

export default function SEO() {
  return (
    <Helmet>
      <title>Anejukwo Destiny | Fullstack Developer (React + Rails)</title>

      <meta
        name="description"
        content="Fullstack developer building SaaS apps, dashboards, and AI systems with React and Ruby on Rails. Available for remote jobs."
      />

      <meta name="keywords" content="
        React Developer, Ruby on Rails Developer, Fullstack Developer,
        Remote Developer, SaaS Developer, UI UX Engineer
      " />

      <meta property="og:title" content="Aracnotech Portfolio" />
      <meta property="og:description" content="Building intelligent systems and SaaS products" />
      <meta property="og:type" content="website" />

      <meta name="robots" content="index, follow" />
    </Helmet>
  );
}