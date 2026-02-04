import React from 'react'
import './performanceByLocation.css'

const PerformanceByLocationCom = ({orders}) => {
    return (
        <>
        <div className='performanceByLocationCom'>
            <div className='locationsProgress'>
                <div className='locationProgressChild'>
                    {performanceByLocation.slice(0, 18).map((location, index) => (
                        <div key={index} className='locationContent'>
                            <h3>{location.location}</h3>
                            <div className='lineProgress'>
                                <div className={'lineProgressProgress'} style={{ width:`${location.progress}%`}}></div>
                            </div>
                            <span>{location.progress}%</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className='locationsProgress'>
                <div className='locationProgressChild'>
                    {performanceByLocation.slice(19, 37).map((location, index) => (
                        <div key={index} className='locationContent'>
                            <h3>{location.location}</h3>
                            <div className='lineProgress'>
                                <div className={'lineProgressProgress'} style={{ width: `${location.progress}%` }}></div>
                            </div>
                            <span>{location.progress}%</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className='locationsProgress'>
                <div className='locationProgressChild'>
                    {performanceByLocation.slice(38, 57).map((location, index) => (
                        <div key={index} className='locationContent'>
                            <h3>{location.location}</h3>
                            <div className='lineProgress'>
                                <div className={'lineProgressProgress'} style={{ width: `${location.progress}%` }}></div>
                            </div>
                            <span>{location.progress}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className={'performanceByLocationPhoneSize'}>
            <div className='locationsProgressPhoneSize'>
                <div className='locationProgressChild'>
                    {performanceByLocation.map((location, index) => (
                        <div key={index} className='locationContent'>
                            <h3>{location.location}</h3>
                            <div className='lineProgress'>
                                <div className={'lineProgressProgress'} style={{ width:`${location.progress}%`}}></div>
                            </div>
                            <span>{location.progress}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </>
    )
}

export default PerformanceByLocationCom

const performanceByLocation = [
    {
        location: 'adrar',
        progress: '5',
    },
    {
        location: 'chlef',
        progress: '8',
    },
    {
        location: 'laghout',
        progress: '2',
    },
    {
        location: 'oum el bouaghi',
        progress: '1',
    },
    {
        location: 'batna',
        progress: '7',
    },
    {
        location: 'bejaia',
        progress: '25',
    },
    {
        location: 'biskra',
        progress: '9',
    },
    {
        location: 'bechar',
        progress: '0',
    },
    {
        location: 'blida',
        progress: '25',
    },
    {
        location: 'bouira',
        progress: '11',
    },
    {
        location: 'tamanrasset',
        progress: '0',
    },
    {
        location: 'tebessa',
        progress: '3',
    },
    {
        location: 'tlemcen',
        progress: '2',
    },
    {
        location: 'tiaret',
        progress: '8',
    },
    {
        location: 'tizi ouzou',
        progress: '34',
    },
    {
        location: 'alger',
        progress: '58',
    },
    {
        location: 'djelfa',
        progress: '14',
    },
    {
        location: 'jijel',
        progress: '3',
    },
    {
        location: 'setif',
        progress: '18',
    },
    {
        location: 'saida',
        progress: '9',
    },
    {
        location: 'skikda',
        progress: '21',
    },
    {
        location: 'sidi bel-Abbes',
        progress: '2',
    },
    {
        location: 'annaba',
        progress: '29',
    },
    {
        location: 'guelma',
        progress: '1',
    },
    {
        location: 'constantine',
        progress: '14',
    },
    {
        location: 'medea',
        progress: '3',
    },
    {
        location: 'mostaganem',
        progress: '12',
    },
    {
        location: "m'Sila",
        progress: '2',
    },
    {
        location: 'mascara',
        progress: '2',
    },
    {
        location: 'ouargla',
        progress: '0',
    },
    {
        location: 'oran',
        progress: '35',
    },
    {
        location: 'el bayadh',
        progress: '0',
    },
    {
        location: 'illizi',
        progress: '0',
    },
    {
        location: 'bordj bou-Arreridj',
        progress: '6',
    },
    {
        location: 'boumerdes',
        progress: '41',
    },
    {
        location: 'el-Tarf',
        progress: '1',
    },
    {
        location: 'tindouf',
        progress: '0',
    },
    {
        location: 'tissemsilt',
        progress: '2',
    },
    {
        location: 'el-Oued',
        progress: '0',
    },
    {
        location: 'khenchela',
        progress: '0',
    },
    {
        location: 'souk ahras',
        progress: '0',
    },
    {
        location: 'tipaza',
        progress: '22',
    },
    {
        location: 'mila',
        progress: '1',
    },
    {
        location: 'ain defla',
        progress: '3',
    },
    {
        location: 'naama',
        progress: '0',
    },
    {
        location: 'temouchent',
        progress: '3',
    },
    {
        location: 'ghardaia',
        progress: '4',
    },
    {
        location: 'relizane',
        progress: '9',
    },
    {
        location: 'timimoun',
        progress: '0',
    },
    {
        location: 'bordj badji mokhtar',
        progress: '0',
    },
    {
        location: 'ouled djellal',
        progress: '0',
    },
    {
        location: 'beni abbes',
        progress: '1',
    },
    {
        location: 'in salah',
        progress: '0',
    },
    {
        location: 'in guezzam',
        progress: '0',
    },
    {
        location: 'touggourt',
        progress: '0',
    },
    {
        location: 'djanet',
        progress: '0',
    },
    {
        location: "el m'Ghair",
        progress: '0',
    },
    {
        location: 'el meniaa',
        progress: '0',
    }
]

