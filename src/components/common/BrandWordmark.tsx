import "@fontsource/syne/800.css";
import styled from "styled-components/macro";

const Base = styled.span<{ size: number }>`
    display: inline-flex;
    align-items: center;
    gap: ${(props) => Math.round(props.size * 0.4)}px;
    vertical-align: middle;
    user-select: none;

    img {
        width: ${(props) => props.size}px;
        height: ${(props) => props.size}px;
        border-radius: ${(props) => Math.round(props.size * 0.25)}px;
    }

    span {
        font-family: "Syne", sans-serif;
        font-weight: 800;
        font-size: ${(props) => Math.round(props.size * 0.6)}px;
        letter-spacing: -0.02em;
        line-height: 1;
        color: #e8e8f5;
    }

    em {
        font-style: normal;
        color: #7c5af0;
    }
`;

/**
 * BoostChat logo mark + "BoostChat" wordmark, styled to match onechat-dashboard.
 * `size` is the height of the logo mark in px; the text scales with it.
 */
export function BrandWordmark({ size = 32 }: { size?: number }) {
    return (
        <Base size={size}>
            <img src="/assets/logo.png" alt="" draggable={false} />
            <span>
                Boost<em>Chat</em>
            </span>
        </Base>
    );
}
