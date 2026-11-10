bs.util.registerNamespace( 'bs.contextMenu' );
bs.contextMenu._storage = { // eslint-disable-line no-underscore-dangle
	popups: {}
};
/**
 * Links get their target title as `data-mw-title` attribute from
 * `mwstake/mediawiki-component-richlinks` (legacy parser and Parsoid).
 * `data-bs-title` is still set by some BlueSpice specific link builders.
 *
 * @param {jQuery} $el
 * @return {string|null}
 */
bs.contextMenu.getTitleFromAnchor = function ( $el ) {
	return $el.attr( 'data-mw-title' ) || $el.attr( 'data-bs-title' ) || null;
};

bs.contextMenu.openMenuOn = function ( $el, title ) {
	if ( !title ) {
		title = bs.contextMenu.getTitleFromAnchor( $el );
	}
	if ( !title ) {
		return false;
	}
	const cached = bs.contextMenu._storage.popups[ title ] || null; // eslint-disable-line no-underscore-dangle
	let popup;
	if ( !cached ) {
		popup = new bs.contextMenu.ContextMenu( {
			forTitle: title,
			$floatableContainer: $el
		} );
		$( 'body' ).append( popup.$element );
		popup.initialize();
		bs.contextMenu._storage.popups[ title ] = popup; // eslint-disable-line no-underscore-dangle
	} else {
		popup = cached;
	}
	if ( !popup.hasItems ) {
		return false;
	}
	popup.setFloatableContainer( $el );
	popup.toggle( true );
	return true;
};
$( () => {
	$( document ).on( 'contextmenu', 'a', function ( e ) {
		const mode = mw.user.options.get( 'bs-contextmenu-modus', 'ctrl' );
		if ( ( mode === 'no-ctrl' && e.ctrlKey ) || ( mode === 'ctrl' && !e.ctrlKey ) ) {
			return true;
		}
		const $anchor = $( this );
		if ( $anchor.hasClass( 'external' ) ) {
			return true;
		}
		return !bs.contextMenu.openMenuOn( $anchor );
	} );
} );
