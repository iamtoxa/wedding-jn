import React from 'react';
import classnames from 'classnames';

import styles from './Description.module.scss';
import Image from '../image';

interface IProps {
    className?: string;
}

const Description: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.description, className)}>
            <Image
                className={styles.description__back}
                src='/images/desc/back.svg'
                alt=''
            />

            <div className={styles.description__content}>
                <div className={styles.description__date}>
                    <Image
                        className={styles.description__dateBg}
                        src='/images/desc/date-bg.svg'
                        alt=''
                    />

                    <span>
                        22.08.2019
                    </span>
                </div>

                <div className={styles.description__p}>
                    Семь лет мы учились ждать, верить и любить друг друга ещё сильнее. И скоро наступит тот день, которого так долго ждали не только мы, но и вы — наши близкие. 
                </div>

                <Image
                    className={styles.description__break}
                    src='/images/desc/heart.svg'
                    alt=''
                />

                <div className={styles.description__p}>
                    Приглашаем вас разделить с нами самый тихий и одновременно с тем самый громкий миг нашей жизни — нашу свадьбу.
                </div>

                <Image
                    className={styles.description__line}
                    src='/images/desc/line.svg'
                    alt=''
                />
            </div>
        </div>
    );
};

export default Description;
