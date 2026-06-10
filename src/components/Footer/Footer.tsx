import React from 'react';
import classnames from 'classnames';

import { FadeInItem, FadeInStagger } from '../FadeIn';
import Image from '../image';

import styles from './Footer.module.scss';

interface IProps {
    className?: string;
}

const Footer: React.FC<IProps> = ({
    className
}) => {
    return (
        <FadeInStagger className={classnames(styles.footer, className)} stagger={0.16}>
            <Image
                className={styles.footer__start}
                src='/images/footer/start.svg'
                alt=''
            />

            <FadeInItem direction='none' distance={36} duration={0.9}>
                <Image
                    className={styles.footer__image}
                    src='/images/footer/image.png'
                    alt=''
                />
            </FadeInItem>

            <FadeInItem>
                <div className={styles.footer__endWrapper}>
                    <Image
                        className={styles.footer__end}
                        src='/images/footer/end.svg'
                        alt=''
                    />

                    <div className={styles.footer__text}>
                        <span>
                            с нетерпением
                        </span>

                        <div className={styles.footer__date}>
                            <Image
                                className={styles.footer__dateBg}
                                src='/images/footer/dateBg.svg'
                                alt=''
                            />
                            <span>
                                ждем встречи!
                            </span>
                        </div>
                    </div>
                </div>
            </FadeInItem>
        </FadeInStagger>
    );
};

export default Footer;
