import { PRODUCTS } from "../../lib/brand";
import { OrderButton } from "./OrderPanel";
import { ProductArt } from "./ProductArt";
import { HoverPop } from "./MotionProvider";
import { Blob } from "./Blob";

export function Collections() {
  return (
    <section id="collections" className="overflow-hidden bg-linen pb-7 pt-[84px]">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1440px] px-5 sm:px-8">
        <h2 className="section-title text-center">Made Just For You</h2>

        <ul data-m="products" className="fit-grid fit-products mt-5 md:mt-7">
          {PRODUCTS.map((item) => (
            <li key={item.id}>
                <OrderButton
                  idea={item.idea}
                  label={`Order ${item.title.toLowerCase()}`}
                  className="group flex w-full flex-col items-center rounded-3xl"
                >
                  <span className="relative block h-[var(--cell)] w-full">
                    <span data-m="product-blob" className="absolute inset-0 flex items-center justify-center">
                      <Blob shape={item.blob.shape} color={item.blob.color} className="blob-squish h-[108%] shrink-0" />
                    </span>
                    <span data-m="product" className="absolute inset-0">
                      <HoverPop className="absolute inset-0">
                        <ProductArt id={item.id} className="absolute inset-0 m-auto h-[82%] max-w-full" />
                      </HoverPop>
                    </span>
                  </span>
                  <span data-m="product-name" className="mt-2 font-display text-[1.05rem] font-semibold leading-tight md:text-[1.45rem]">{item.title}</span>
                </OrderButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
