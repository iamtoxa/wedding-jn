import React from 'react';
import classnames from 'classnames';

import { FadeIn, FadeInItem, FadeInStagger } from '../FadeIn';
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
            <FadeIn direction="none" duration={1.2}>
                <Image
                    className={styles.description__back}
                    src='/images/desc/back.svg'
                    alt=''
                />
            </FadeIn>

            <FadeInStagger className={styles.description__content} delayChildren={1} stagger={0.14}>
                <FadeInItem>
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
                </FadeInItem>

                <FadeInItem>
                    <div className={styles.description__p}>
                        Семь лет мы учились ждать, верить и любить друг друга ещё сильнее. И скоро наступит тот день, которого так долго ждали не только мы, но и вы — наши близкие. 
                    </div>
                </FadeInItem>

                <FadeInItem direction="none" duration={0.8}>
                    <Image
                        className={styles.description__break}
                        src='/images/desc/heart.svg'
                        alt=''
                    />
                </FadeInItem>

                <FadeInItem>
                    <div className={styles.description__p}>
                        Приглашаем вас разделить с нами самый тихий и одновременно с тем самый громкий миг нашей жизни — нашу свадьбу.
                    </div>
                </FadeInItem>

                <FadeInItem direction="none" duration={0.9}>
                    <Image
                        className={styles.description__line}
                        src='/images/desc/line.svg'
                        alt=''
                    />
                </FadeInItem>
            </FadeInStagger>
        </div>
    );
};

export default Description;
