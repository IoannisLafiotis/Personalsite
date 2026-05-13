import Slider from 'react-infinite-logo-slider'
import TechnologyIcon from '../technology-icon'

const SingleTech = ({ techIcons }: { techIcons: any }) => {
  const { title } = techIcons

  return (
    <Slider.Slide>
      <div className='flex items-center gap-3'>
        <TechnologyIcon title={title} className='size-10 shrink-0' />
        <span className='text-sm font-medium whitespace-nowrap text-dark_black/70 dark:text-white/70'>
          {title}
        </span>
      </div>
    </Slider.Slide>
  )
}

export default SingleTech
