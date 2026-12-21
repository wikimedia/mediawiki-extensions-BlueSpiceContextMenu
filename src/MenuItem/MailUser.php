<?php

namespace BlueSpice\ContextMenu\MenuItem;

use MediaWiki\Context\IContextSource;
use MediaWiki\MediaWikiServices;
use MediaWiki\Message\Message;
use MediaWiki\SpecialPage\SpecialPage;

class MailUser extends BaseUserAction {

	/**
	 * @return string
	 */
	public function getIconClass() {
		return 'message';
	}

	/**
	 * @return Message
	 */
	public function getLabelMessage() {
		return wfMessage( 'bs-contextmenu-user-mail' );
	}

	/**
	 * @return string String of the URL.
	 */
	public function getUrl() {
		return SpecialPage::getTitleFor( 'Emailuser', $this->targetUser->getName() )->getFullURL();
	}

	/**
	 * @return string
	 */
	public function getId() {
		return 'bs-cm-item-mailuser';
	}

	/**
	 * @param IContextSource $context
	 * @return bool
	 */
	public function shouldList( $context ) {
		if ( !$this->targetUser || !$this->targetUser->isRegistered() ) {
			return false;
		}
		if ( !$this->targetUser->canReceiveEmail() ) {
			return false;
		}
		return MediaWikiServices::getInstance()
			->getEmailUserFactory()
			->newEmailUser( $context->getAuthority() )
			->canSend()
			->isGood();
	}

}
