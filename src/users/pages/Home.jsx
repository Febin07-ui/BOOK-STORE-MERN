import React from 'react'
import Header from '../components/Header'
import Footer from '../../assets/components/Footer'
import { FaSearch } from 'react-icons/fa'

function Home() {
  return (
    <>
      <Header />
      <div>
        {/* landing part */}
        <div style={{height:'700px'}} className='flex justify-center items-center flex-col bg-[url(background.jpg)] bg-cover bg-center h-screen'>
          <div className='w-full flex justify-center items-center flex-col'>
            <h1 className='text-5xl font-bold mb-2 text-white'>Wonderful Gifts</h1>
            <p className='text-white'>Gift your Family and friends a book</p>
            {/* searh */}
            <div className='mt-9 flex items-center'>
              <input type="text" className='bg-white rounded-3xl text-black w-100 
              placeholder-gray-500 p-2' placeholder='Search Books Here' />
              <button className='text-gray-500' style={{marginLeft:'-40px'}}><FaSearch/></button>
            </div>
          </div>
        </div>
        {/* new arrival */}
        <section className='md:px-40 p-5 my-5 flex flex-col justify-center items-center mt-20'>
          <h1 className='text-3xl font-bold text-stone-900'>NEW ARRIVALS</h1>
          <h2 className='text-2xl mb-10'>Explore Our Latest Collection </h2>
          
          <div className='grid grid-cols-1 md:grid-cols-4 gap-x-16 gap-y-7 '>
            <div className='h-70 w-50 shadow-2xl p-3'>
              <img src="https://png.pngtree.com/template/20200807/ourmid/pngtree-color-matching-autumn-photography-book-cover-design-image_400413.jpg" alt="" />
              <p className='text-blue-900 text-center mt-4'>author</p>
              <p className='text-center '>book name</p>
              <p className='text-center '>$10</p>
            </div>
            <div className='h-70 w-50 shadow-2xl p-3'>
              <img src="https://img.freepik.com/free-psd/world-book-day-template-design_23-2151326778.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
              <p className='text-blue-900 text-center mt-4'>author</p>
              <p className='text-center'>book name</p>
              <p className='text-center'>$10</p>
            </div>
            <div className='h-70 w-50 shadow-2xl p-3'>
              <img src="https://media.istockphoto.com/id/1329614638/vector/brochure-design-cover-modern-layout-annual-report-poster-flyer-in-a4.jpg?s=612x612&w=0&k=20&c=AqyW5nykTdPUptmlBO4ge-zMiPTDJuHAIiHqNktzfto=" alt="" />
              <p className='text-blue-900 text-center mt-4'>author</p>
              <p className='text-center '>book name</p>
              <p className='text-center '>$10</p>
            </div>
            <div className='h-70 w-50 shadow-2xl p-3'>
              <img src="https://media.gettyimages.com/id/1332320231/vector/cover-design-and-annual-report-cover-template-a4-size-for-brochure-design-magazine-poster.jpg?s=612x612&w=gi&k=20&c=tet5uIlR_x6mC9qjRzFujFgOJMCZMy69WDabmriFdU0=" alt="" />
              <p className='text-blue-900 text-center mt-4'>author</p>
              <p className='text-center '>book name</p>
              <p className='text-center '>$10</p>
            </div>
          </div>
          <div className='flex justify-center items-center mt-20'>
            <button className='p-5 bg-stone-800 text-white rounded h-10 flex justify-center items-center hover:bg-stone-700'>Explore More</button>
          </div>
          

        </section>
        {/* author */}
        <section className='grid md:grid-cols-2 p-10 gap-6'>
          <div>
            <h1 className='text-3xl font-bold text-stone-900 text-center'>Featured Authers</h1>
            <h2 className='text-2xl mb-10 text-center'>Captivates with every word </h2>
            <p>Every book here carries a story beyond its pages. We connect readers with pre-loved books, making knowledge affordable and sustainable. Our
             mission is simple—rescue books, inspire minds, and build a community where every read matters.Driven by a love for literature, we collect, inspect,
              and share second-hand books ready for their next reader. Through reuse, we promote learning, save costs, and reduce waste—keeping stories alive, one book at a time.
            </p>
            <p className='mt-4'>
              Books changed our world, and now we change theirs. We believe great reads shouldn’t be expensive. By giving old books a new home, we support students, passionate readers, and the planet we all share
            </p>
          </div>
          <div>
            <img src="https://t3.ftcdn.net/jpg/03/59/42/28/360_F_359422840_6ZgJdJS5sOgXeDxYoFMrng55CzyVmK9j.jpg" alt="" />
          </div>
        </section>
        {/* testimony */}
        <section className='flex flex-col justify-center items-center '>
          <h1 className='text-3xl font-bold'>TESTIMONIALS</h1>
          <h2 className='text-2xl mb-10 '>See what others are saying</h2>
  
          <img className='w-60 h-40' src="https://www.kindpng.com/picc/m/168-1684815_round-image-png-girl-transparent-png.png" alt="" />
          <h2 className='text-2xl '>TREESA JOSEPH</h2>
          <p className='text-xl p-20'>What our readers say truly motivates us. Many students and book lovers shared how this store changed their reading journey. Nikhil, a college student, mentioned, “I was able to get all my semester books at almost half the original cost. It helped me focus on my studies without worrying about spending thousands on books.” Aishwarya was surprised by the quality when her parcel arrived. She said, 
          “I honestly expected some wear and tear, but the books were so well-kept, they felt almost new!” </p>



        </section>
      </div>
      <Footer/>
    </>
  )
}

export default Home