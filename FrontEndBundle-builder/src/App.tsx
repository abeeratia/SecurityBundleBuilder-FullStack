import { BundleBuilder } from './features/bundle-builder/BundleBuilder';
import { ReviewPanel } from './features/review-panel/ReviewPanel';

function App() {
  return (
    <div className="min-h-screen bg-white py-6 md:py-10 px-4 md:px-8">
      <div className="max-w-[1140px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-center">
        <div className="w-full lg:max-w-[700px]">
          <BundleBuilder />
        </div>
        <div className="w-full md:max-w-[500px] lg:max-w-none lg:w-[380px] shrink-0 mx-auto lg:mx-0">
          <ReviewPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
