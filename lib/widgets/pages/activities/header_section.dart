import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

import 'package:monti_pallidi_website/theme_extensions.dart';

class HeaderSection extends StatelessWidget {
  const HeaderSection({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    final minHeight = mediaQuery.size.height;
    final theme = Theme.of(context);
    final displayLarge = theme.textTheme.displayLarge?.copyWith(
      color: theme.colorScheme.onPrimary,
    );
    final bodyLarge = theme.textTheme.bodyLarge?.copyWith(
      color: theme.colorScheme.onPrimary,
    );
    final appLocalizations = AppLocalizations.of(context);
    final isMobile = mediaQuery.isMobile;

    return Container(
      constraints: BoxConstraints.tightFor(height: min(1300, minHeight)),
      decoration: BoxDecoration(
        image: DecorationImage(
          image: const AssetImage('images/activities_main.jpg'),
          fit: BoxFit.cover,
          colorFilter: ColorFilter.mode(
            theme.colorScheme.overlay,
            BlendMode.hardLight,
          ),
        ),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.max,
        children: [
          if (!isMobile) ...[
            Expanded(child: Container()),
          ],
          Expanded(
            child: Center(
              child: Container(
                padding: !isMobile
                    ? const EdgeInsets.symmetric(
                        vertical: 32,
                        horizontal: 64,
                      )
                    : const EdgeInsets.all(32),
                child: Column(
                  crossAxisAlignment: !isMobile
                      ? CrossAxisAlignment.start
                      : CrossAxisAlignment.center,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      appLocalizations.activities_headline,
                      style: displayLarge,
                      textAlign: !isMobile ? TextAlign.start : TextAlign.center,
                    ),
                    if (!isMobile) ...[
                      const SizedBox(height: 4),
                    ] else ...[
                      const SizedBox(height: 64),
                    ],
                    Text(
                      appLocalizations.activities_description,
                      style: bodyLarge,
                      textAlign: !isMobile ? TextAlign.start : TextAlign.center,
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
