import {
    addSeparatorPath,
    removeSeparatorPath,
    separatorFolderRows,
    separatorPaths,
    setSeparatorFolderPlacement,
    topLevelFolderPaths
} from '../../settings-separator-paths';

describe('settings separator paths', () => {
    it('adds a selected folder once and keeps one path per line', () => {
        expect(addSeparatorPath('DailyNotes\nDAB', 'DAB')).toBe('DailyNotes\nDAB')
        expect(addSeparatorPath('DailyNotes\nDAB', 'Clippings')).toBe('DailyNotes\nDAB\nClippings')
    })

    it('removes a selected folder path', () => {
        expect(removeSeparatorPath('DailyNotes\nDAB\nClippings', 'DAB')).toBe('DailyNotes\nClippings')
    })

    it('marks paths not present in the vault as missing', () => {
        expect(separatorPaths('DailyNotes\nMissing', new Set(['DailyNotes']))).toEqual([
            {path: 'DailyNotes', missing: false},
            {path: 'Missing', missing: true}
        ])
    })

    it('keeps only top-level folder paths for suggestions', () => {
        expect(topLevelFolderPaths(['DAB', 'Snippets/Shell', 'Clippings', 'MacOS/Agents'])).toEqual([
            'Clippings',
            'DAB'
        ])
    })

    it('combines before and after paths into folder placement rows', () => {
        expect(separatorFolderRows('DailyNotes\nDAB', 'DAB\nMissing', new Set(['DailyNotes', 'DAB']))).toEqual([
            {path: 'DAB', placement: 'both', missing: false},
            {path: 'DailyNotes', placement: 'after', missing: false},
            {path: 'Missing', placement: 'before', missing: true}
        ])
    })

    it('sets separator placement across before and after path lists', () => {
        expect(setSeparatorFolderPlacement('DailyNotes', 'DAB', 'DAB', 'both')).toEqual({
            after: 'DailyNotes\nDAB',
            before: 'DAB'
        })
        expect(setSeparatorFolderPlacement('DailyNotes\nDAB', 'DAB', 'DAB', 'before')).toEqual({
            after: 'DailyNotes',
            before: 'DAB'
        })
    })
})
