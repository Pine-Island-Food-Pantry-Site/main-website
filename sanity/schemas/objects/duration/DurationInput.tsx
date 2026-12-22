import { ArrowRightIcon } from '@sanity/icons/ArrowRight'
import { Box, Flex } from '@sanity/ui'
import { useCallback, useMemo } from 'react'
import type { ObjectInputProps, RenderFieldCallback } from 'sanity'

export function DurationInput(props: ObjectInputProps) {
	const { members, renderDefault } = props

	const pubDateMembers = useMemo(
		() =>
			members.filter(
				(mem) => mem.kind === 'field' && mem.name === 'publishedAt',
			),
		[members],
	)

	const renderField: RenderFieldCallback = useCallback(
		(props) => props.children,
		[],
	)

	return (
		<Flex align="center" gap={3}>
			<Box flex={1}>
				{renderDefault({ ...props, members: pubDateMembers, renderField })}
			</Box>
			<ArrowRightIcon />
		</Flex>
	)
}
