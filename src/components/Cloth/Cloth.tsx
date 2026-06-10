import React from 'react';
import classnames from 'classnames';

import { FadeIn, FadeInItem, FadeInStagger } from '../FadeIn';
import Image from '../image';

import styles from './Cloth.module.scss';

interface IProps {
    className?: string;
}

const Cloth: React.FC<IProps> = ({
    className
}) => {
    return (
        <FadeInStagger className={classnames(styles.cloth, className)} stagger={0.14}>
            <FadeInItem>
                <div className={styles.cloth__title}>
                    дресс-код

                    <Image
                        className={styles.cloth__deco}
                        src='/images/cloth/deco.svg'
                        alt=''
                    />
                </div>
            </FadeInItem>

            <FadeInItem>
                <div className={styles.cloth__text}>
                    Мы будем рады если в своих нарядах вы поддержите цветовую палитру нашей свадьбы
                </div>
            </FadeInItem>

            <FadeInItem direction="none" duration={1}>
                <Image
                    className={styles.cloth__colors}
                    src='/images/cloth/colors.svg'
                    alt=''
                />
            </FadeInItem>
        </FadeInStagger>
    );
};

export default Cloth;
