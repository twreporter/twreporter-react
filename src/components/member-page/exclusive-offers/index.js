import React, { useContext } from 'react'
import styled from 'styled-components'
import PropTypes from 'prop-types'
import Card from './card'
import MobileTitleBar from './mobile-title-bar'
import { CoreContext } from '../../../contexts'
import { Content, BenefitsContainer, CardListContainer } from './styles'
import { Title2 } from '@twreporter/react-components/lib/title-bar'
import FetchingWrapper from '@twreporter/react-components/lib/is-fetching-wrapper'
import { PillButton } from '@twreporter/react-components/lib/button'
import {
  MobileOnly,
  TabletAndAbove,
} from '@twreporter/react-components/lib/rwd'
import origins from '@twreporter/core/lib/constants/request-origins'

const ExclusiveOffersContainer = styled.div`
  width: 100%;
`

const Loading = styled.div``
const LoadingMask = FetchingWrapper(Loading)

const DonateButton = styled(PillButton)`
  flex-shrink: 0;
  text-decoration: none;
`

const TrailblazerHeading = () => {
  const { releaseBranch } = useContext(CoreContext)
  const heading = {
    title: '成為開創者',
    subtitle: '每月贊助 500 元以上，享更多回饋',
    renderButton: (
      <DonateButton
        forwardedAs="a"
        href={origins.forClientSideRendering[releaseBranch]?.support}
        target="_blank"
        rel="noopener noreferrer"
        text="立即贊助"
        size={PillButton.Size.S}
        style={PillButton.Style.DARK}
      />
    ),
  }

  return (
    <>
      <TabletAndAbove>
        <Title2 {...heading} />
      </TabletAndAbove>
      <MobileOnly>
        <MobileTitleBar {...heading} />
      </MobileOnly>
    </>
  )
}

const PrivilegeSection = ({ title, cards, granted = false }) => (
  <BenefitsContainer>
    {granted ? <Title2 title={title} /> : <TrailblazerHeading />}
    {cards.length ? (
      <CardListContainer>
        {cards.map(card => (
          <Card
            key={card.key}
            title={card.name}
            icon={card.image_url}
            badge={card.badge}
            description={card.description}
            dimmed={!granted}
            discountCode={granted ? card.discount_code : null}
            links={granted ? card.links : []}
          />
        ))}
      </CardListContainer>
    ) : (
      <p>目前沒有{title}</p>
    )}
  </BenefitsContainer>
)

PrivilegeSection.propTypes = {
  title: PropTypes.string.isRequired,
  cards: PropTypes.array.isRequired,
  granted: PropTypes.bool,
}

const ExclusiveOffers = ({ privileges }) => (
  <ExclusiveOffersContainer>
    <LoadingMask isFetching={!privileges} showSpinner={!privileges}>
      {privileges &&
        (privileges.error ? (
          <p>暫時無法載入權益，請稍後再試</p>
        ) : (
          <Content>
            <PrivilegeSection
              title="已擁有的權益"
              cards={privileges.granted}
              granted
            />
            {privileges.missing?.length ? (
              <PrivilegeSection
                title="尚未擁有的權益"
                cards={privileges.missing}
              />
            ) : null}
          </Content>
        ))}
    </LoadingMask>
  </ExclusiveOffersContainer>
)

ExclusiveOffers.propTypes = {
  privileges: PropTypes.shape({
    error: PropTypes.bool,
    granted: PropTypes.array,
    missing: PropTypes.array,
  }),
}

export default ExclusiveOffers
