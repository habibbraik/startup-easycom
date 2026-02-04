import React from 'react'
import './filterNotifications.css'

const FilterNotifications = ({ goToSlide, currentIndex }) => {
    return (
        <div className='filterNotifications'>
            {filterNotifications.map((item, index) => (
                <button key={index} onClick={()=>goToSlide(index)} className={currentIndex === index ? 'filterNotificationBtn active' : 'filterNotificationBtn'}>
                    {item}
                </button>
            ))}
        </div>
    )
}

export default FilterNotifications

const filterNotifications = [
    'all', 'unwanted', 'favorite'
]