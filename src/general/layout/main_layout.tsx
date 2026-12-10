import { Outlet } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import  Header  from "./header";
import Footer from "./footer";
import { useGetLayoutQuery } from "../../cms/api/cms.api";
import { getMediaUrl } from "../../utils/media";

const MainLayout = () => {
  const { data: layout } = useGetLayoutQuery();
  const seo = layout?.seo;
  return (
    <>
      <Helmet>
        <title>{seo?.title}</title>
        <meta name="description" content={seo?.description} />
        <meta name="keywords" content={seo?.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content={seo?.title} />
        <meta property="og:description" content={seo?.description} />
        <meta property="og:type" content="website" />
        {seo?.url && <meta property="og:url" content={seo.url} />}
        {seo?.image && <meta property="og:image" content={getMediaUrl(seo.image)} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo?.title} />
        <meta name="twitter:description" content={seo?.description} />
      </Helmet>
      <div className="flex min-h-screen flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default MainLayout;
