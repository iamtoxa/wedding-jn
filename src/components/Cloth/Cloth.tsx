import React from 'react';
import classnames from 'classnames';

import Image from '../image';

import styles from './Cloth.module.scss';

interface IProps {
    className?: string;
}

const Cloth: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.cloth, className)}>
            <div className={styles.cloth__title}>
                дресс-код

                <Image
                    className={styles.cloth__deco}
                    src='/images/cloth/deco.svg'
                    alt=''
                />
            </div>

            <div className={styles.cloth__text}>
                Мы будем рады если в своих нарядах вы поддержите цветовую палитру нашей свадьбы
            </div>

            <Image
                className={styles.cloth__colors}
                src='/images/cloth/colors.svg'
                alt=''
            />
        </div>
    );
};

export default Cloth;
