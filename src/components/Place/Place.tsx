import React from 'react';
import classnames from 'classnames';

import { FadeInItem, FadeInStagger } from '../FadeIn';
import styles from './Place.module.scss';
import Image from '../image';

interface IProps {
    className?: string;
}

const Place: React.FC<IProps> = ({
    className
}) => {
    return (
        <FadeInStagger className={classnames(styles.place, className)} stagger={0.14}>
            <FadeInItem direction="up" distance={36}>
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
                            {'Банкетный зал "На Берегу" \nг. Липецк площадь Мира 2Б'}
                        </div>
                    </div>
                </div>
            </FadeInItem>

            <FadeInItem direction="up" distance={24}>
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
            </FadeInItem>

            <FadeInItem direction="none" duration={1}>
                <Image
                    className={styles.place__hr}
                    src='/images/place/hr.svg'
                    alt=''
                />
            </FadeInItem>
        </FadeInStagger>
    );
};

export default Place;
