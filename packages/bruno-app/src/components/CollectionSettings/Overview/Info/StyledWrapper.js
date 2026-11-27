import styled from 'styled-components';
import { rgba } from 'polished';

const StyledWrapper = styled.div`
  .version-value-wrap {
    display: flex;
    min-width: 0;
    max-width: 220px;
  }

  .version-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .icon-box {
    &.location {
      background-color: ${(props) => rgba(props.theme.textLink, 0.08)};
      border: 1px solid ${(props) => rgba(props.theme.textLink, 0.09)};

      svg {
        color: ${(props) => props.theme.textLink};
      }
    }

    &.environments {
      background-color: ${(props) => rgba(props.theme.colors.text.green, 0.08)};
      border: 1px solid ${(props) => rgba(props.theme.colors.text.green, 0.09)};

      svg {
        color: ${(props) => props.theme.colors.text.green};
      }
    }

    &.requests {
      background-color: ${(props) => rgba(props.theme.colors.text.purple, 0.08)};
      border: 1px solid ${(props) => rgba(props.theme.colors.text.purple, 0.09)};

      svg {
        color: ${(props) => props.theme.colors.text.purple};
      }
    }

    &.share {
      background-color: ${(props) => rgba(props.theme.textLink, 0.08)};
      border: 1px solid ${(props) => rgba(props.theme.textLink, 0.09)};

      svg {
        color: ${(props) => props.theme.textLink};
      }
    }

    &.version {
      background-color: ${(props) => rgba(props.theme.colors.text.yellow, 0.1)};
      border: 1px solid ${(props) => rgba(props.theme.colors.text.yellow, 0.1)};

      svg {
        color: ${(props) => props.theme.colors.text.yellow};
      }
    }

    &.generate-docs {
      background-color: ${(props) => rgba(props.theme.accents.primary, 0.08)};
      border: 1px solid ${(props) => rgba(props.theme.accents.primary, 0.09)};

      svg {
        color: ${(props) => props.theme.accents.primary};
      }
    }
  }

  .method-count-label {
    font-weight: 500;
    color: ${(props) => props.theme.colors.text.muted};

    &.method-all {
      color: ${(props) => props.theme.colors.text.purple};
    }
    &.method-get {
      color: ${(props) => props.theme.request.methods.get};
    }
    &.method-post {
      color: ${(props) => props.theme.request.methods.post};
    }
    &.method-put {
      color: ${(props) => props.theme.request.methods.put};
    }
    &.method-patch {
      color: ${(props) => props.theme.request.methods.patch};
    }
    &.method-delete {
      color: ${(props) => props.theme.request.methods.delete};
    }
    &.method-head {
      color: ${(props) => props.theme.request.methods.head};
    }
    &.method-options {
      color: ${(props) => props.theme.request.methods.options};
    }
    &.method-gql {
      color: ${(props) => props.theme.request.gql};
    }
    &.method-grpc {
      color: ${(props) => props.theme.request.grpc};
    }
    &.method-ws {
      color: ${(props) => props.theme.request.ws};
    }
  }
`;

export default StyledWrapper;
