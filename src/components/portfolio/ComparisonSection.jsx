import React from 'react';
import ZoomableImage from './ZoomableImage';

export default function ComparisonSection({
  number,
  title,
  tag,
  contextTitle,
  contextDescription,
  solutionTitle,
  solutionDescription,
  control,
  variant,
  resultsImage,
  resultsCaption
}) {
  const sides = [control, variant];

  return (
    <section className="max-w-4xl mx-auto mb-32">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-2">
        <h2 className="text-2xl font-bold">
          <span className="text-indigo-600">{number}.</span> {title}
        </h2>
        <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full tracking-wide">{tag}</span>
      </div>

      {(contextTitle || contextDescription) && (
        <div className="bg-white border border-gray-100 rounded-xl p-8 md:p-10 mb-8">
          <div className="inline-block px-3 py-1 bg-gray-100 text-xs font-semibold rounded-full mb-4">THE CONTEXT</div>
          {contextTitle && <h3 className="text-[19px] font-medium mb-3">{contextTitle}</h3>}
          {contextDescription && <p className="text-[15px] text-gray-600 leading-relaxed">{contextDescription}</p>}

          {(solutionTitle || solutionDescription) && (
            <>
              {solutionTitle && <h3 className="text-[19px] font-medium mb-3 mt-8">{solutionTitle}</h3>}
              {solutionDescription && <p className="text-[15px] text-gray-600 leading-relaxed">{solutionDescription}</p>}
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {sides.map((side, idx) => (
          <div key={idx} className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100 bg-white">
              <span className="text-sm font-semibold text-gray-800">{side?.label}</span>
            </div>

            {side?.landingImg ? (
              <>
                <ZoomableImage
                  src={side.landingImg}
                  alt={`${side.label} landing page`}
                  className="w-full h-[420px] bg-white p-4"
                  imgClassName="w-full h-full object-contain object-top"
                />
                {side.orderImg && (
                  <div className="p-4 border-t border-gray-100 bg-white">
                    <span className="text-xs text-gray-400 font-medium block mb-2">Order Page</span>
                    <ZoomableImage
                      src={side.orderImg}
                      alt={`${side.label} order page`}
                      className="w-full h-[160px]"
                      imgClassName="w-full h-full object-contain object-top"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="w-full h-[420px] flex items-center justify-center text-gray-300 text-sm">
                Coming soon
              </div>
            )}
          </div>
        ))}
      </div>

      {resultsImage && (
        <div className="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 bg-white">
            <span className="text-sm font-semibold text-gray-800">Experiment Results So Far</span>
          </div>
          <ZoomableImage
            src={resultsImage}
            alt="Experiment results so far"
            className="w-full bg-white p-4"
            imgClassName="w-full h-auto object-contain"
          />
          {resultsCaption && (
            <div className="px-6 py-4 text-center border-t border-gray-100 bg-white">
              <p className="text-sm font-medium text-gray-700">{resultsCaption}</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
