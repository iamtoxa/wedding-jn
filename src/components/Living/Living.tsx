import React from 'react';
import classnames from 'classnames';

import { FadeInItem, FadeInStagger } from '../FadeIn';
import Image from '../image';

import styles from './Living.module.scss';

interface IProps {
    className?: string;
}

const Living: React.FC<IProps> = ({
    className
}) => {
    return (
        <FadeInStagger className={classnames(styles.living, className)} stagger={0.14}>
            <FadeInItem direction="up" distance={40}>
                <div className={styles.living__wrapper}>
                    <Image
                        className={styles.living__bg}
                        src='/images/living/bg.svg'
                        alt=''
                    />

                    <div className={styles.living__content}>
                        <div className={styles.living__title}>
                            проживание
                        </div>

                        <div className={styles.living__text}>
                            Дорогие гости, праздник состоится в Липецке. Мы можем организовать для вас проживание, если вам это нужно. Напишите, пожалуйста, как можно раньше и мы постараемся подыскать вам уютное место.
                        </div>
                    </div>
                </div>
            </FadeInItem>
        </FadeInStagger>
    );
};

export default Living;
