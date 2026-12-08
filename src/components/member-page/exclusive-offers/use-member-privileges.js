import { useEffect, useState } from 'react'
import axios from 'axios'
import twreporterRedux from '@twreporter/redux'

const { formURL } = twreporterRedux.utils

export default function useMemberPrivileges(enabled, apiOrigin, userID, jwt) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    setResult(null)
    if (!enabled || !apiOrigin || !(userID > 0) || !jwt) return

    const source = axios.CancelToken.source()
    async function fetchPrivileges() {
      try {
        const response = await axios.get(
          formURL(apiOrigin, `/v2/users/${userID}`, { include: 'privileges' }),
          {
            headers: { Authorization: `Bearer ${jwt}` },
            timeout: 10000,
            cancelToken: source.token,
          }
        )
        const {
          granted_privileges: granted,
          missing_privileges: missing,
        } = response.data.data
        if (!Array.isArray(granted) || !Array.isArray(missing)) {
          throw new Error('Incomplete member privileges')
        }
        if (!source.token.reason) setResult({ userID, granted, missing })
      } catch (err) {
        if (!source.token.reason) setResult({ userID, error: true })
      }
    }
    fetchPrivileges()
    return () => source.cancel()
  }, [enabled, apiOrigin, userID, jwt])

  return enabled && result?.userID === userID ? result : null
}
