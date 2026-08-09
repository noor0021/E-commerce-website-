import React from 'react'

const NewsletterBox = () => {
  return (
    <div className='text-center'>

        <p className='text-2xl font-medium text-gray-800'>Subscribe now and get 20% off</p>
        <p className = 'text-gray-400 mt-3'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore ipsam exercitationem molestiae, quas voluptatum debitis numquam commodi dolorum corporis repellendus enim incidunt possimus consectetur soluta similique voluptates dicta illum ut!
        </p>
        <form>
            <input className='w-full sm:flex-1 outline-none' type = "email" placeholder='enter your name' />
            <button type = 'submit' className='bg-black text-white text-xs px-10 py-4'>SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsletterBox