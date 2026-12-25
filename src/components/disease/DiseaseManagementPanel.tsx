"use client";
import { CheckIcon } from "@/components/icons";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { pick } from "@/lib/localize";
import type { Disease, Locale } from "@/lib/types";

type DiseaseManagementProps = {
  disease: Disease;
  locale: Locale;
};

export default function DiseaseManagementPanel({
  disease,
  locale,
}: DiseaseManagementProps) {
  const [selectIndex, setSelectIndex] = useState(0);

  const { management } = disease;

  const manageMethods = [
    management.cultural,
    management.biological,
    management.chemical,
  ] as const;

  const selectedMethod = manageMethods[selectIndex];

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const nextIndex = (selectIndex + 1) % manageMethods.length;
  const prevIndex =
    (selectIndex - 1 + manageMethods.length) % manageMethods.length;
  const lastIndex = manageMethods.length - 1;

  const rtlAware = locale === "fa";

  function handleKeyButtons(event: React.KeyboardEvent<HTMLButtonElement>) {
    const rightIndex = rtlAware ? prevIndex : nextIndex;
    const leftIndex = rtlAware ? nextIndex : prevIndex;

    if (event.key === "Home") {
      event.preventDefault();
      buttonRefs.current[0]?.focus();
      setSelectIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      buttonRefs.current[lastIndex]?.focus();
      setSelectIndex(lastIndex);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      buttonRefs.current[rightIndex]?.focus();
      setSelectIndex(rightIndex);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      buttonRefs.current[leftIndex]?.focus();
      setSelectIndex(leftIndex);
    }
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Management methods"
        className="flex  overflow-hidden rounded-t-2xl border border-line bg-paper"
      >
        {manageMethods.map((method, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            id={`management-tab-${index}`}
            aria-selected={index === selectIndex}
            aria-controls="management-panel"
            tabIndex={index === selectIndex ? 0 : -1}
            ref={(element) => {
              buttonRefs.current[index] = element;
            }}
            onKeyDown={handleKeyButtons}
            onClick={() => setSelectIndex(index)}
            className={`flex flex-1 items-center justify-center border-b border-line  px-6 py-4 text-sm font-semibold text-white transition-colors focus-visible:outline-offset-[-3px] sm:border-b-0 sm:border-e ${
              index === selectIndex ? "bg-forest" : "bg-muted text-ink"
            }`}
          >
            {pick(method.title, locale)}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="management-panel"
        aria-labelledby={`management-tab-${selectIndex}`}
        tabIndex={0}
        className=" rounded-b-2xl border border-line bg-paper p-6 sm:p-8 md:p-10 border-t-0"
      >
        <div>
          <h3 className="mt-5 max-w-prose  text-muted">
            {pick(selectedMethod.intro, locale)}
          </h3>

          <ul role="list" className="mt-7 space-y-4">
            {pick(selectedMethod.items, locale).map((item, index) => (
              <li className="flex gap-3" key={index}>
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-soft-green text-forest">
                  <CheckIcon className="size-3" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
