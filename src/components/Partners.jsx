import Adove from '../assets/logos/adove.svg'
import CocaCola from '../assets/logos/cocacola.svg'
import CodeAcademy from '../assets/logos/code-academy.svg'
import Mattered from '../assets/logos/mattered.svg'
import ConationalBank from '../assets/logos/national-bank.svg'
import Subway from '../assets/logos/subway.svg'

const Partners = () => {
    const partners = [
        {name: "Adove", image: Adove},
        {name: "Coca Cola", image: CocaCola},
        {name: "Code Academy", image: CodeAcademy},
        {name: "Mattered", image: Mattered},
        {name: "Conational Bank", image: ConationalBank},
        {name: "Subway", image: Subway},
    ]

    const duplicatedPartners = [...partners, ...partners, ...partners, ...partners]
  return (
    <div className='mt-18 relative overflow-hidden bg-gray-300 md:py-14 py-9'>
        <div className='flex animate-marquee whitespace-nowrap '>
            {
                duplicatedPartners.map((partner, index) => (
                    <img key={index} src={partner.image} alt={partner.name} className='h-8 mx-6 object-contain min-w-30 hover:scale-110 transition-transform duration-200 opacity-100 hover:opacity-100'/>
                ))
            }
        </div>
    </div>
  )
}

export default Partners