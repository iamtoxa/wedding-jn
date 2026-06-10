import React from 'react';
import classnames from 'classnames';

import { FadeIn, FadeInItem, FadeInStagger } from '../FadeIn';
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
            <FadeInStagger trigger="mount" stagger={0.18} delayChildren={0.35}>
                <FadeInItem direction="up" distance={24}>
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

                    <FadeIn direction="none" duration={0.9} delay={1}>
                        <Image
                            className={styles.hero__addImage}
                            src='/images/hero/additional.svg'
                            alt=''
                        />
                    </FadeIn>
                </FadeInItem>


                <FadeInItem direction="up" distance={48} duration={1.1} scale={1.04}>
                    <Image
                        className={styles.hero__image}
                        src='/images/hero/main.png'
                        alt=''
                    />
                </FadeInItem>
            </FadeInStagger>
        </div>
    );
};

export default Hero;
