import { Cafe } from '@/components/sections/Cafe'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Gallery } from '@/components/sections/Gallery'
import { Hero } from '@/components/sections/Hero'
import { Location } from '@/components/sections/Location'
import { Reviews } from '@/components/sections/Reviews'
import { Stays } from '@/components/sections/Stays'
import { Story } from '@/components/sections/Story'

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Story />
        <Stays />
        <Experience />
        <Cafe />
        <Reviews />
        <Location />
        <Gallery />
      </main>
      <Contact />
    </>
  )
}
