import React, { useState } from 'react';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import './dateFilterProperties.css';

const days = Array.from({ length: 31 }, (_, i) => i + 1); // Generates days 1-31

const DateFilterProperties = ({ fromDay, setFromDay, fromMonth, setFromMonth, toDay, toMonth, setToDay, setToMonth, months }) => {
    const [fromDayDirection, setFromDayDirection] = useState('');
    const [fromMonthDirection, setFromMonthDirection] = useState('');
    const [toDayDirection, setToDayDirection] = useState('');
    const [toMonthDirection, setToMonthDirection] = useState('');

    const animateChange = (setter, value, setDirection, change) => {
        setDirection(change); // Set animation direction (up/down)
        setTimeout(() => {
            setter(value); // Change the value after animation
            setDirection(''); // Reset animation
        }, 300); // Match the CSS transition time
    };

    return (
        <div className='dateFilterProperties'>
            <div className='dateFilterHeader'>
                <img src="/general/timing.png" alt="timing" />
                <h3>Timing</h3>
            </div>
            <div className='dateDetailFilter'>

                {/* FROM */}
                <div className='dateChoosingFilter'>
                    <h4>From</h4>
                    <div className='inputChoosingFilter'>
                        <div className='horizontalChoosing'>
                            <span className={fromDay === 31 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setFromDay, fromDay < 31 ? fromDay + 1 : 31, setFromDayDirection, 'up')}>
                                <IoIosArrowUp />
                            </span>
                            <span className={`animatedValue ${fromDayDirection === 'up'? 'moveUp' : fromDayDirection === 'down' ? 'moveDown' : ''}`}>{fromDay}</span>
                            <span className={fromDay === 1 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setFromDay, fromDay > 1 ? fromDay - 1 : 1, setFromDayDirection, 'down')}>
                                <IoIosArrowDown />
                            </span>
                        </div>

                        <div className='horizontalChoosing monthsChoosing'>
                            <span className={fromMonth === 11 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setFromMonth, fromMonth < 11 ? fromMonth + 1 : 11, setFromMonthDirection, 'up')}>
                                <IoIosArrowUp />
                            </span>
                            <span className={`animatedValue ${fromMonthDirection === 'up'? 'moveUp' : fromMonthDirection === 'down' ? 'moveDown' : ''}`}>{months[fromMonth]}</span>
                            <span className={fromMonth === 0 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setFromMonth, fromMonth > 0 ? fromMonth - 1 : 0, setFromMonthDirection, 'down')}>
                                <IoIosArrowDown />
                            </span>
                        </div>
                        <span>2025</span>
                    </div>
                </div>

                {/* TO */}
                <div className='dateChoosingFilter'>
                    <h4>To</h4>
                    <div className='inputChoosingFilter'>
                        <div className='horizontalChoosing'>
                            <span className={toDay === 31 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setToDay, toDay < 31 ? toDay + 1 : 31, setToDayDirection, 'up')}>
                                <IoIosArrowUp />
                            </span>
                            <span className={`animatedValue ${toDayDirection === 'up' ? 'moveUp' : toDayDirection === 'down' ? 'moveDown' : ''}`}>{toDay}</span>
                            <span className={toDay === 1 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setToDay, toDay > 1 ? toDay - 1 : 1, setToDayDirection, 'down')}>
                                <IoIosArrowDown />
                            </span>
                        </div>

                        <div className='horizontalChoosing monthsChoosing'>
                            <span className={toMonth === 11 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setToMonth, toMonth < 11 ? toMonth + 1 : 11, setToMonthDirection, 'up')}>
                                <IoIosArrowUp />
                            </span>
                            <span className={`animatedValue ${toMonthDirection === 'up' ? 'moveUp' : toMonthDirection === 'down' ? 'moveDown' : ''}`}>{months[toMonth]}</span>
                            <span className={toMonth === 0 ? 'arrowChoosing maxValue' : 'arrowChoosing'}
                                onClick={() => animateChange(setToMonth, toMonth > 0 ? toMonth - 1 : 0, setToMonthDirection, 'down')}>
                                <IoIosArrowDown />
                            </span>
                        </div>
                        <span>2025</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DateFilterProperties;
