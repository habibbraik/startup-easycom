import React from 'react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import './filterProperties.css';

const FilterProperties = () => {
    return (
        <div className='filterProperties'>
            <div className='filterPropertiesHeader'>
                <img src="/general/filter.png" alt="" />
                <h3>filter</h3>
            </div>
            <div className='middleFilterProperties'>
                <div className='productFilterProperties'>
                    <h4>product</h4>
                    <div className='inputOfChangeFilter'>
                        <span>all</span>
                        <div className='changeFilterArrows'>
                            <span><IoIosArrowBack /></span>
                            <span><IoIosArrowForward /></span>
                        </div>
                    </div>
                </div>
                <div className='productFilterProperties'>
                    <h4>credibility</h4>
                    <div className='inputOfChangeFilter'>
                        <span>random</span>
                        <div className='changeFilterArrows'>
                            <span><IoIosArrowBack /></span>
                            <span><IoIosArrowForward /></span>
                        </div>
                    </div>
                </div>
            </div>
            <button>Save</button>
        </div>
    )
}

export default FilterProperties