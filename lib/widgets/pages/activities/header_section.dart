import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';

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

    return Container(
      constraints: BoxConstraints.tightFor(height: min(1080, minHeight)),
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
          Expanded(child: Container()),
          Expanded(
            child: Center(
              child: Container(
                padding: const EdgeInsets.symmetric(
                  vertical: 32,
                  horizontal: 64,
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      appLocalizations.activities_headline,
                      style: displayLarge,
                    ),
                    const SizedBox(height: 4),
                    Text(
                      appLocalizations.activities_description,
                      style: bodyLarge,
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
