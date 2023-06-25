import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/utils.dart';

class BookNowButton extends StatelessWidget {
  const BookNowButton({super.key});

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      onPressed: () {
        goToIperbooking(AppLocalizations.of(context).locale);
      },
      style: FilledButton.styleFrom(
        fixedSize: const Size.fromHeight(40),
        padding: const EdgeInsets.only(left: 16, right: 24),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        mainAxisSize: MainAxisSize.min,
        children: [
          const Icon(Icons.bookmark_outline),
          const SizedBox(width: 12),
          Text(AppLocalizations.of(context).appbar_actions_book),
        ],
      ),
    );
  }
}
