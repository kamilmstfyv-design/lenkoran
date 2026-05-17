import CategoryButtons from "@/components/categoryButtons/CategoryButtons";
import SlideScreen from "@/components/slideScreen/SlideScreen";
import { Suspense } from "react";

const Home = () => {
  return (
    <div>
      <SlideScreen />
      <Suspense fallback={<div>Kateqoriyalar yüklənir...</div>}>
        <CategoryButtons />
      </Suspense>
    </div>
  );
};

export default Home;
