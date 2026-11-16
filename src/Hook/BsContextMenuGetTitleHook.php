<?php

namespace BlueSpice\ContextMenu\Hook;

use MediaWiki\Title\Title;

interface BsContextMenuGetTitleHook {

	/**
	 * @param Title|null &$title
	 * @return void
	 */
	public function onBsContextMenuGetTitle( ?Title &$title ): void;
}
