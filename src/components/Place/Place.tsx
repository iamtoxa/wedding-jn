import React from 'react';
import classnames from 'classnames';

import styles from './Place.module.scss';
import Image from '../image';

interface IProps {
    className?: string;
}

const Place: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.place, className)}>
            <div className={styles.place__wrapper}>
                <Image
                    className={styles.place__bg}
                    src='/images/place/bg.svg'
                    alt=''
                />

                <div className={styles.place__content}>
                    <div className={styles.place__title}>
                        место
                    </div>

                    <div className={styles.place__text}>
                        {'Банкетный зал "На Берегу" \nг. Липецк площадь Мира 25'}
                    </div>
                </div>
            </div>

            <div className={styles.place__date}>
                <Image
                    className={styles.place__dateBg}
                    src='/images/place/date-bg.svg'
                    alt=''
                />

                <span>
                    Ждем вас в <span>15:00</span>
                </span>
            </div>

            <Image
                className={styles.place__hr}
                src='/images/place/hr.svg'
                alt=''
            />
        </div>
    );
};

export default Place;
