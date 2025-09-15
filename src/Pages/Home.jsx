import React from 'react'
import Navbar from '../components/Navbar'
import TrendingMovies from '../components/TrendingMovies'
import BottomNavbar from '../components/BottomNavbar'
import CinemaMovies from '../components/CinemaMovies'
import Animation from '../components/Animation'
import Adventure from '../components/Adventure'
import Comedy from '../components/Comedy'
import Drama from '../components/Drama'
import Horror from '../components/Horror'
import PopularTvShows from '../components/PopularTvShows'
import Crime from '../components/Crime'
import Documentary from '../components/Documentary'
import PopularOnXPRIME from '../components/PopularOnXPRIME'
import History from '../components/History'
import Music from '../components/Music'
import Footer from '../components/Footer'
import FeaturedHero from '../components/FeaturedHero'
import MediumScreenNavBar from '../components/MediumScreenNavBar'

function Home() {
  return (
    <div className='bg-black'>
        <Navbar />
        <MediumScreenNavBar />
        <FeaturedHero />
        <TrendingMovies />
        <CinemaMovies />
        <Animation />
        <Adventure />
        <Comedy />
        <Drama />
        <Horror />
        <PopularTvShows />
        <Crime />
        <Documentary />
        <PopularOnXPRIME />
        <History />
        <Music />
        <Footer />
        <BottomNavbar />
    </div>
  )
}

export default Home