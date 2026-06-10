import React from 'react';
import classnames from 'classnames';

import Image from '../image';

import styles from './Hero.module.scss';

interface IProps {
    className?: string;
}

const Hero: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.hero, className)}>
            <div className={styles.hero__names}>
                <div className={styles.hero__row}>
                    <span className={styles.hero__name}>
                        Настя
                    </span>
                    <span className={styles.hero__symbol}>+</span>
                </div>
                <div className={styles.hero__row}>
                    <span className={styles.hero__name}>
                        Жан
                    </span>
                    <span className={styles.hero__symbol}>=</span>
                    <Image
                        className={styles.hero__heart}
                        src='/images/hero/heart.svg'
                        alt=''
                    />
                </div>
            </div>

            <Image
                className={styles.hero__addImage}
                src='/images/hero/additional.svg'
                alt=''
            />

            <Image
                className={styles.hero__image}
                src='/images/hero/main.png'
                alt=''
            />
        </div>
    );
};

export default Hero;
