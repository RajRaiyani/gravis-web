import { listProductCategories } from "@/services/api/product-category.api";
import { CategoryCarousel } from "./category-carousel";
import { SectionHeading } from "@/components/shared/section-heading";

export const Categories = async () => {
  const categories = await listProductCategories();

  if (!categories?.length) {
    return (
      <section className="px-4 py-14 md:px-6 md:py-16 lg:px-8">
        <div className="mx-auto w-full">
          <SectionHeading
            title="Shop by usage"
            subtitle="No categories yet. Please check back soon for products organized by use."
          />
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white px-4 py-14 md:px-6 md:py-16 lg:px-8">
      <div className="mx-auto w-full">
        <div className="mb-8">
          <SectionHeading
            title="Shop by usage"
            subtitle="Find the right generator for home backup, commercial sites, or industrial power — browse by how you plan to use it."
          />
        </div>
        <CategoryCarousel categories={categories} />
      </div>
    </section>
  );
};
