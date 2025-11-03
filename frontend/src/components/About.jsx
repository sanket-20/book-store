import React from 'react'

function About() {
  return (
    <div>
      <div id="about" class="relative bg-white overflow-hidden mt-16">
    <div class="max-w-7xl mx-auto">
        <div class="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <svg class="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
                fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="50,0 100,0 50,100 0,100"></polygon>
            </svg>

            <div class="pt-1"></div>

            <main class="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                <div class="sm:text-center lg:text-left">
                    <h2 class="my-6 text-2xl tracking-tight font-extrabold text-gray-900 sm:text-3xl md:text-4xl">
                        About me
                    </h2>

                    <p>
                    Bookstore gives you an online shopping cart and point-of-sale system for your school's bookstore. Online shoppers can browse and purchase items via the shopping interface or via Buy Now links for individual items embedded on other sites. In-person sales can be handled using Point of Sale, which works with USB barcode scanners and credit card readers. Students who want to pay later can charge their Bookstore orders to their accounts. On the back end, you can manage inventory, process online orders, and run sales reports. Additionally, all Bookstore transactions are automatically fed into your General Ledger..
                    </p>
                </div>
            </main>
        </div>
    </div>
    <div class="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img class="h-56 w-full object-cover object-top sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://media.istockphoto.com/id/2038163656/photo/young-man-shopping-books.webp?a=1&b=1&s=612x612&w=0&k=20&c=d58JWwWglEOnbZLlUXzaa0JTogJ3R2nvuDWwW7TQE08=" alt=""/>
    </div>
</div>
    </div>
  )
}

export default About
