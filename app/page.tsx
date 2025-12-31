import { HeroSection } from "@/components/hero-section"
import { MusicSection } from "@/components/music-section"
import { StorySection } from "@/components/story-section"
import { GallerySection } from "@/components/gallery-section"
import { ForYouSection } from "@/components/for-you-section"
import { ClosingSection } from "@/components/closing-section"

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <MusicSection />
      <StorySection />
      <GallerySection />
      <ForYouSection />
      <ClosingSection />
    </main>
  )
}
