import { Meta, StoryObj } from '@storybook/react'
import Header from '.'

const meta = {
	title: 'components/Header',
	component: Header,
	tags: ['autodocs'],
} satisfies Meta<typeof Header>

export default meta

type Story = StoryObj<typeof meta>

export const Template: Story = {
	render: () => <Header />,
}

Template.storyName = 'Header'
