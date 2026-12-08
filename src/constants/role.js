import { MEMBER_ROLE } from '@twreporter/core/lib/constants/member-role'

export const MEMBER_ROLE_DATA = {
  [MEMBER_ROLE.explorer]: {
    name: '探索者',
    key: MEMBER_ROLE.explorer,
  },
  [MEMBER_ROLE.action_taker]: {
    name: '行動者',
    key: MEMBER_ROLE.action_taker,
  },
  [MEMBER_ROLE.trailblazer]: {
    name: '開創者',
    key: MEMBER_ROLE.trailblazer,
  },
}

export function getMemberCard(roles) {
  // go-api returns non-expired roles in descending weight order.
  const activeRole = roles?.find(role =>
    Object.prototype.hasOwnProperty.call(MEMBER_ROLE_DATA, role?.key)
  )
  const role = MEMBER_ROLE_DATA[activeRole?.key || MEMBER_ROLE.explorer]
  const isFriend = (roles || []).some(
    role =>
      role?.key === 'trailblazer_ntch_6' || role?.key === 'trailblazer_ntch_12'
  )

  return {
    role,
    isFriend,
    assetKey: isFriend ? `${role.key}_friend` : role.key,
  }
}
