import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import ResourceCard from '../../src_assets/common/assets/web/ResourceCard.vue'

describe('ResourceCard', () => {
  it('links to CarryDesk and to the documentation of the Sunshine branch it is built from', () => {
    const wrapper = mount(ResourceCard, { global: { mocks: { $t: key => key } } })

    expect(wrapper.findAll('a').map(link => link.attributes('href'))).toEqual([
      'https://github.com/SoftFever/CarryDesk',
      'https://docs.lizardbyte.dev/projects/sunshine/master/',
      'https://github.com/SoftFever/CarryDesk/blob/master/LICENSE',
      'https://github.com/SoftFever/CarryDesk/blob/master/NOTICE',
    ])
  })
})
