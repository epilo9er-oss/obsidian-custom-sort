export interface SeparatorPath {
    path: string
    missing: boolean
}

export type SeparatorPlacement = 'before' | 'after' | 'both'

export interface SeparatorFolderRow extends SeparatorPath {
    placement: SeparatorPlacement
}

const pathLines = (value: string): string[] =>
    value.split('\n').map(line => line.trim()).filter(line => line)

export const addSeparatorPath = (value: string, path: string): string => {
    const paths = pathLines(value)
    return paths.includes(path) ? paths.join('\n') : [...paths, path].join('\n')
}

export const removeSeparatorPath = (value: string, path: string): string =>
    pathLines(value).filter(existingPath => existingPath !== path).join('\n')

export const separatorPaths = (value: string, existingPaths: Set<string>): SeparatorPath[] =>
    pathLines(value).map(path => ({
        path,
        missing: !existingPaths.has(path)
    }))

export const topLevelFolderPaths = (paths: string[]): string[] =>
    paths.filter(path => !path.includes('/')).sort((a, b) => a.localeCompare(b))

export const separatorFolderRows = (after: string, before: string, existingPaths: Set<string>): SeparatorFolderRow[] => {
    const afterPaths = new Set(pathLines(after))
    const beforePaths = new Set(pathLines(before))
    const paths = Array.from(new Set([...afterPaths, ...beforePaths])).sort((a, b) => a.localeCompare(b))
    return paths.map(path => ({
        path,
        placement: afterPaths.has(path) && beforePaths.has(path) ? 'both' : (beforePaths.has(path) ? 'before' : 'after'),
        missing: !existingPaths.has(path)
    }))
}

export const setSeparatorFolderPlacement = (
    after: string,
    before: string,
    path: string,
    placement: SeparatorPlacement
): {after: string, before: string} => ({
    after: placement === 'after' || placement === 'both'
        ? addSeparatorPath(after, path)
        : removeSeparatorPath(after, path),
    before: placement === 'before' || placement === 'both'
        ? addSeparatorPath(before, path)
        : removeSeparatorPath(before, path)
})
